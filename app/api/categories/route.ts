
import crypto from "node:crypto";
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

export async function GET() {
  try {
    const categories = await prisma.categories.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(categories);
  } catch (error) {
    console.error("GET /api/categories error:", error);

    return NextResponse.json(
      { error: "Gagal mengambil data kategori" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireApiUser();

    if (session.user.role !== "admin") {
      return NextResponse.json(
        { error: "Hanya admin yang boleh menambahkan kategori" },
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
    let slug = baseSlug;
    let counter = 1;

    while (await prisma.categories.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter++}`;
    }

    const category = await prisma.categories.create({
      data: {
        id: crypto.randomUUID(),
        name,
        slug,
        description,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(category, { status: 201 });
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

    console.error("POST /api/categories error:", error);

    const code =
      error && typeof error === "object" && "code" in error
        ? error.code
        : undefined;

    if (code === "P2002") {
      return NextResponse.json(
        { error: "Slug kategori sudah digunakan" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Gagal menyimpan kategori" },
      { status: 500 }
    );
  }
}
