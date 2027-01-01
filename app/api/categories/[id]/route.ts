
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/api";

function toSlug(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function checkAdmin() {
  const session = await requireApiUser();

  if (session.user.role !== "admin") {
    return NextResponse.json(
      { error: "Hanya admin yang boleh mengelola kategori" },
      { status: 403 }
    );
  }

  return null;
}

function getPrismaCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return undefined;

  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : undefined;
}

async function handleUpdate(req: Request, context: RouteContext) {
  try {
    const denied = await checkAdmin();
    if (denied) return denied;

    const { id } = await context.params;
    const cleanId = String(id ?? "").trim();

    if (!cleanId) {
      return NextResponse.json(
        { error: "ID kategori tidak valid" },
        { status: 400 }
      );
    }

    const existing = await prisma.categories.findUnique({
      where: { id: cleanId },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Kategori tidak ditemukan" },
        { status: 404 }
      );
    }

    const body = await req.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Format body JSON tidak valid" },
        { status: 400 }
      );
    }

    const name = String(body.name ?? "").trim();

    const description =
      typeof body.description === "string" && body.description.trim()
        ? body.description.trim()
        : null;

    if (!name) {
      return NextResponse.json(
        { error: "Nama kategori wajib diisi" },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(name) || "kategori";
    let slug = existing.slug;

    if (baseSlug !== existing.slug) {
      let candidate = baseSlug;
      let counter = 1;

      while (
        await prisma.categories.findFirst({
          where: {
            slug: candidate,
            NOT: { id: cleanId },
          },
        })
      ) {
        candidate = `${baseSlug}-${counter++}`;
      }

      slug = candidate;
    }

    const updated = await prisma.categories.update({
      where: { id: cleanId },
      data: {
        name,
        slug,
        description,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "status" in error &&
      typeof error.status === "number"
    ) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : "Akses ditolak" },
        { status: error.status }
      );
    }

    console.error("UPDATE /api/categories/[id] error:", error);

    const code = getPrismaCode(error);

    if (code === "P2002") {
      return NextResponse.json(
        { error: "Slug kategori sudah digunakan" },
        { status: 409 }
      );
    }

    if (code === "P2025") {
      return NextResponse.json(
        { error: "Kategori tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: "Gagal memperbarui kategori" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request, context: RouteContext) {
  return handleUpdate(req, context);
}

export async function PUT(req: Request, context: RouteContext) {
  return handleUpdate(req, context);
}

export async function DELETE(_req: Request, context: RouteContext) {
  try {
    const denied = await checkAdmin();
    if (denied) return denied;

    const { id } = await context.params;
    const cleanId = String(id ?? "").trim();

    if (!cleanId) {
      return NextResponse.json(
        { error: "ID kategori tidak valid" },
        { status: 400 }
      );
    }

    const existing = await prisma.categories.findUnique({
      where: { id: cleanId },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Kategori tidak ditemukan" },
        { status: 404 }
      );
    }

    await prisma.$transaction(async (tx) => {
      // Hapus relasi kategori dengan produk terlebih dahulu.
      // Data produk tetap dipertahankan.
      await tx.product_categories.deleteMany({
        where: { categoryId: cleanId },
      });

      await tx.categories.delete({
        where: { id: cleanId },
      });
    });

    return NextResponse.json({
      ok: true,
      message: "Kategori berhasil dihapus",
    });
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "status" in error &&
      typeof error.status === "number"
    ) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : "Akses ditolak" },
        { status: error.status }
      );
    }

    console.error("DELETE /api/categories/[id] error:", error);

    const code = getPrismaCode(error);

    if (code === "P2025") {
      return NextResponse.json(
        { error: "Kategori tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: "Gagal menghapus kategori" },
      { status: 500 }
    );
  }
}
