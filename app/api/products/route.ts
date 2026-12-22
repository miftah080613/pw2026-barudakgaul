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

function normalizeCategoryIds(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const ids = input
    .map((v) => String(v ?? "").trim())
    .filter(Boolean);
  return Array.from(new Set(ids));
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
      { error: "Gagal mengambil data produk", detail: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const storeId = String(body?.storeId ?? "").trim();
    const name = String(body?.name ?? "").trim();
    const description = String(body?.description ?? "").trim();
    const priceNum = Number(body?.price);
    const stockNum = Number(body?.stock ?? 0);
    const status =
      typeof body?.status === "string" && body.status.trim()
        ? body.status.trim()
        : "ACTIVE";
    const imageUrl =
      typeof body?.imageUrl === "string" && body.imageUrl.trim()
        ? body.imageUrl.trim()
        : null;
    const categoryIds = normalizeCategoryIds(body?.categoryIds);

    if (!storeId) {
      return NextResponse.json({ error: "Toko wajib dipilih" }, { status: 400 });
    }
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

    const store = await prisma.stores.findUnique({ where: { id: storeId } });
    if (!store) {
      return NextResponse.json(
        { error: "Toko tidak ditemukan" },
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
          storeId,
          name,
          slug,
          description,
          price: priceNum.toFixed(2),
          stock: stockNum,
          imageUrl,
          status,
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
              categories: { select: { id: true, name: true, slug: true } },
            },
          },
        },
      });
    });

    return NextResponse.json(
      {
        id: created!.id,
        storeId: created!.storeId,
        name: created!.name,
        slug: created!.slug,
        description: created!.description,
        price: Number(created!.price),
        stock: created!.stock,
        imageUrl: created!.imageUrl,
        status: created!.status,
        createdAt: created!.createdAt,
        updatedAt: created!.updatedAt,
        store: created!.stores,
        categories: created!.product_categories.map((pc) => pc.categories),
        categoryIds: created!.product_categories.map((pc) => pc.categoryId),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan produk", detail: String(error) },
      { status: 500 }
    );
  }
}