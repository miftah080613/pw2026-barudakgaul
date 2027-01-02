
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/api";

const MAIN_STORE_NAME = "UMKM BarudakGaul";
const MAIN_STORE_SLUG = "umkm-barudakgaul";

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function checkAdmin() {
  const session = await requireApiUser();

  if (session.user.role !== "admin") {
    return NextResponse.json(
      { error: "Hanya admin yang boleh mengelola toko" },
      { status: 403 }
    );
  }

  return null;
}

async function handleUpdate(req: Request, context: RouteContext) {
  try {
    const denied = await checkAdmin();
    if (denied) return denied;

    const { id } = await context.params;
    const cleanId = String(id ?? "").trim();

    if (!cleanId) {
      return NextResponse.json(
        { error: "ID toko tidak valid" },
        { status: 400 }
      );
    }

    const existing = await prisma.stores.findUnique({
      where: { id: cleanId },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Toko tidak ditemukan" },
        { status: 404 }
      );
    }

    if (existing.slug !== MAIN_STORE_SLUG) {
      return NextResponse.json(
        { error: "Hanya toko utama UMKM BarudakGaul yang dapat dikelola" },
        { status: 403 }
      );
    }

    const body = await req.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Format body JSON tidak valid" },
        { status: 400 }
      );
    }

    if (
      body.name !== undefined &&
      String(body.name).trim() !== MAIN_STORE_NAME
    ) {
      return NextResponse.json(
        { error: `Nama toko harus tetap ${MAIN_STORE_NAME}` },
        { status: 400 }
      );
    }

    if (body.slug !== undefined && body.slug !== MAIN_STORE_SLUG) {
      return NextResponse.json(
        { error: "Slug toko utama tidak boleh diubah" },
        { status: 400 }
      );
    }

    const description =
      body.description !== undefined
        ? typeof body.description === "string" &&
          body.description.trim()
          ? body.description.trim()
          : null
        : existing.description;

    const updated = await prisma.stores.update({
      where: { id: cleanId },
      data: {
        name: MAIN_STORE_NAME,
        slug: MAIN_STORE_SLUG,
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

    console.error("UPDATE /api/stores/[id] error:", error);

    return NextResponse.json(
      { error: "Gagal memperbarui toko" },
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

export async function DELETE(_req: Request, _context: RouteContext) {
  try {
    const denied = await checkAdmin();
    if (denied) return denied;

    return NextResponse.json(
      {
        error:
          "Toko utama UMKM BarudakGaul tidak dapat dihapus karena digunakan oleh produk.",
      },
      { status: 403 }
    );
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

    console.error("DELETE /api/stores/[id] error:", error);

    return NextResponse.json(
      { error: "Gagal memproses penghapusan toko" },
      { status: 500 }
    );
  }
}
