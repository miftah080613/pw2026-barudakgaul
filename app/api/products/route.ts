
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/api";

const ALLOWED_STATUSES = new Set(["ACTIVE", "DRAFT", "INACTIVE"]);
const MAIN_STORE_SLUG = "umkm-barudakgaul";

function toSlug(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeCategoryIds(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  return Array.from(
    new Set(input.map((v) => String(v ?? "").trim()).filter(Boolean))
  );
}

function isValidImageUrl(value: string): boolean {
  if (value.startsWith("/")) return true;

  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function getPrismaCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : undefined;
}

export async function GET() {
  try {
    const products = await prisma.products.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        stores: {
          select: { id: true, name: true, slug: true },
        },
        product_categories: {
          include: {
            categories: {
              select: { id: true, name: true, slug: true },
            },
          },
        },
      },
    });

    const formatted = products.map((p) => ({
      id: p.id,
      storeId: p.storeId,
      name: p.name,
      slug: p.slug,
      description: p.description,
      price: Number(p.price),
      stock: p.stock,
      imageUrl: p.imageUrl,
      status: p.status,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      store: p.stores,
      categories: p.product_categories.map((pc) => pc.categories),
      categoryIds: p.product_categories.map((pc) => pc.categoryId),
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data produk" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireApiUser();

    if (session.user.role !== "admin") {
      return NextResponse.json(
        { error: "Hanya admin yang boleh menambahkan produk" },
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
    const description = String(body.description ?? "").trim();
    const priceNum = Number(body.price);
    const stockNum = Number(body.stock ?? 0);

    const rawStatus =
      typeof body.status === "string" && body.status.trim()
        ? body.status.trim().toUpperCase()
        : "ACTIVE";

    const imageUrl =
      typeof body.imageUrl === "string" && body.imageUrl.trim()
        ? body.imageUrl.trim()
        : null;

    const categoryIds = normalizeCategoryIds(body.categoryIds);

    if (!name) {
      return NextResponse.json(
        { error: "Nama produk wajib diisi" },
        { status: 400 }
      );
    }

    if (!description) {
      return NextResponse.json(
        { error: "Deskripsi produk wajib diisi" },
        { status: 400 }
      );
    }

    if (!Number.isFinite(priceNum) || priceNum < 0) {
      return NextResponse.json(
        { error: "Harga produk tidak valid" },
        { status: 400 }
      );
    }

    if (!Number.isInteger(stockNum) || stockNum < 0) {
      return NextResponse.json(
        { error: "Stok produk harus bilangan bulat >= 0" },
        { status: 400 }
      );
    }

    if (!ALLOWED_STATUSES.has(rawStatus)) {
      return NextResponse.json(
        { error: "Status produk tidak valid" },
        { status: 400 }
      );
    }

    if (imageUrl && !isValidImageUrl(imageUrl)) {
      return NextResponse.json(
        { error: "URL gambar produk tidak valid" },
        { status: 400 }
      );
    }

    const store = await prisma.stores.findUnique({
      where: { slug: MAIN_STORE_SLUG },
    });

    if (!store) {
      return NextResponse.json(
        { error: "Toko utama UMKM BarudakGaul belum ditemukan" },
        { status: 404 }
      );
    }

    if (categoryIds.length > 0) {
      const existingCats = await prisma.categories.findMany({
        where: { id: { in: categoryIds } },
        select: { id: true },
      });

      if (existingCats.length !== categoryIds.length) {
        return NextResponse.json(
          { error: "Satu atau lebih kategori tidak ditemukan" },
          { status: 400 }
        );
      }
    }

    const baseSlug = toSlug(name) || "produk";
    let slug = baseSlug;
    let counter = 1;

    while (await prisma.products.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter++}`;
    }

    const productId = crypto.randomUUID();
    const now = new Date();

    const created = await prisma.$transaction(async (tx) => {
      const product = await tx.products.create({
        data: {
          id: productId,
          storeId: store.id,
          name,
          slug,
          description,
          price: priceNum.toFixed(2),
          stock: stockNum,
          imageUrl,
          status: rawStatus,
          updatedAt: now,
        },
      });

      if (categoryIds.length > 0) {
        await tx.product_categories.createMany({
          data: categoryIds.map((categoryId) => ({
            productId,
            categoryId,
          })),
          skipDuplicates: true,
        });
      }

      return tx.products.findUnique({
        where: { id: product.id },
        include: {
          stores: { select: { id: true, name: true, slug: true } },
          product_categories: {
            include: {
              categories: {
                select: { id: true, name: true, slug: true },
              },
            },
          },
        },
      });
    });

    if (!created) {
      return NextResponse.json(
        { error: "Produk gagal dibuat" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        id: created.id,
        storeId: created.storeId,
        name: created.name,
        slug: created.slug,
        description: created.description,
        price: Number(created.price),
        stock: created.stock,
        imageUrl: created.imageUrl,
        status: created.status,
        createdAt: created.createdAt,
        updatedAt: created.updatedAt,
        store: created.stores,
        categories: created.product_categories.map((pc) => pc.categories),
        categoryIds: created.product_categories.map((pc) => pc.categoryId),
      },
      { status: 201 }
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

    console.error("POST /api/products error:", error);

    const code = getPrismaCode(error);

    if (code === "P2002") {
      return NextResponse.json(
        { error: "Data produk duplikat" },
        { status: 409 }
      );
    }

    if (code === "P2003") {
      return NextResponse.json(
        { error: "Relasi toko atau kategori tidak valid" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Gagal menyimpan produk" },
      { status: 500 }
    );
  }
}
