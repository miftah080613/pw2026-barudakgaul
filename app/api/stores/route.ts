
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/api";

const MAIN_STORE_NAME = "UMKM BarudakGaul";
const MAIN_STORE_SLUG = "umkm-barudakgaul";

export async function GET() {
  try {
    const stores = await prisma.stores.findMany({
      where: { slug: MAIN_STORE_SLUG },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(stores);
  } catch (error) {
    console.error("GET /api/stores error:", error);

    return NextResponse.json(
      { error: "Gagal mengambil data toko" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireApiUser();

    if (session.user.role !== "admin") {
      return NextResponse.json(
        { error: "Hanya admin yang boleh mengelola toko" },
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

    if (name !== MAIN_STORE_NAME) {
      return NextResponse.json(
        { error: `Nama toko harus ${MAIN_STORE_NAME}` },
        { status: 400 }
      );
    }

    const existingStore = await prisma.stores.findFirst();

    if (existingStore) {
      return NextResponse.json(
        { error: "Toko utama sudah tersedia. Toko baru tidak dapat dibuat." },
        { status: 409 }
      );
    }

    const description =
      typeof body.description === "string" && body.description.trim()
        ? body.description.trim()
        : null;

    const store = await prisma.stores.create({
      data: {
        id: crypto.randomUUID(),
        name: MAIN_STORE_NAME,
        slug: MAIN_STORE_SLUG,
        description,
        updatedAt: new Date(),
        user: {
          connect: { id: session.user.id },
        },
      },
    });

    return NextResponse.json(store, { status: 201 });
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

    console.error("POST /api/stores error:", error);

    return NextResponse.json(
      { error: "Gagal menyimpan toko" },
      { status: 500 }
    );
  }
}
