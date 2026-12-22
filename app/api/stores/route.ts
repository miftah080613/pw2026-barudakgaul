import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function toSlug(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  try {
    const stores = await prisma.stores.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(stores);
  } catch (error) {
    console.error("GET /api/stores error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data toko", detail: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const description =
      typeof body?.description === "string" && body.description.trim()
        ? body.description.trim()
        : null;

    if (!name) {
      return NextResponse.json(
        { error: "Nama toko wajib diisi" },
        { status: 400 }
      );
    }

    const owner = await prisma.user.findFirst({
      select: { id: true },
      orderBy: { createdAt: "asc" },
    });

    if (!owner) {
      return NextResponse.json(
        { error: "Belum ada user pemilik toko di database" },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(name) || "toko";
    let slug = baseSlug;
    let counter = 1;
    while (await prisma.stores.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter++}`;
    }

    const now = new Date();
    const store = await prisma.stores.create({
      data: {
        id: crypto.randomUUID(),
        name,
        slug,
        description,
        updatedAt: now,
        user: { connect: { id: owner.id } },
      },
    });

    return NextResponse.json(store, { status: 201 });
  } catch (error) {
    console.error("POST /api/stores error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan toko", detail: String(error) },
      { status: 500 }
    );
  }
}