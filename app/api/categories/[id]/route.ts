import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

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

async function handleUpdate(req: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const cleanId = String(id ?? "").trim();
    if (!cleanId) {
      return NextResponse.json(
        { error: "ID kategori tidak valid" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const description =
      typeof body?.description === "string" && body.description.trim()
        ? body.description.trim()
        : null;

    if (!name) {
      return NextResponse.json(
        { error: "Nama kategori wajib diisi" },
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

    const baseSlug = toSlug(name) || "kategori";
    let slug = existing.slug;
    if (baseSlug !== existing.slug) {
      let candidate = baseSlug;
      let counter = 1;
      while (
        await prisma.categories.findFirst({
          where: { slug: candidate, NOT: { id: cleanId } },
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
    console.error("UPDATE /api/categories/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui kategori", detail: String(error) },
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

    await prisma.categories.delete({ where: { id: cleanId } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/categories/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus kategori", detail: String(error) },
      { status: 500 }
    );
  }
}