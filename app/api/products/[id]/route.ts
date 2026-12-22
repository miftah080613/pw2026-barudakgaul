import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const ALLOWED_STATUSES = new Set(["ACTIVE", "DRAFT", "INACTIVE"]);

function toSlug(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeCategoryIds(input: unknown): string[] | undefined {
  if (input === undefined) return undefined;
  if (!Array.isArray(input)) return [];
  const ids = input.map((v) => String(v ?? "").trim()).filter(Boolean);
  return Array.from(new Set(ids));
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

async function parseJsonBody(
  req: Request
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false }> {
  try {
    const raw = await req.json();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return { ok: false };
    }
    return { ok: true, data: raw as Record<string, unknown> };
  } catch {
    return { ok: false };
  }
}

function getPrismaCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : undefined;
}

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_req: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const cleanId = String(id ?? "").trim();
    if (!cleanId) {
      return NextResponse.json(
        { error: "ID produk tidak valid" },
        { status: 400 }
      );
    }

    const p = await prisma.products.findUnique({
      where: { id: cleanId },
      include: {
        stores: { select: { id: true, name: true, slug: true } },
        product_categories: {
          include: {
            categories: { select: { id: true, name: true, slug: true } },
          },
        },
      },
    });

    if (!p) {
      return NextResponse.json(
        { error: "Produk tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({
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
    });
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil detail produk" },
      { status: 500 }
    );
  }
}

async function handleUpdate(req: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const cleanId = String(id ?? "").trim();
    if (!cleanId) {
      return NextResponse.json(
        { error: "ID produk tidak valid" },
        { status: 400 }
      );
    }

    const existing = await prisma.products.findUnique({
      where: { id: cleanId },
    });
    if (!existing) {
      return NextResponse.json(
        { error: "Produk tidak ditemukan" },
        { status: 404 }
      );
    }

    const parsed = await parseJsonBody(req);
    if (!parsed.ok) {
      return NextResponse.json(
        { error: "Format body JSON tidak valid" },
        { status: 400 }
      );
    }

    const body = parsed.data;
    const storeId =
      body.storeId !== undefined
        ? String(body.storeId ?? "").trim()
        : existing.storeId;
    const name =
      body.name !== undefined ? String(body.name ?? "").trim() : existing.name;
    const description =
      body.description !== undefined
        ? String(body.description ?? "").trim()
        : existing.description;
    const priceNum =
      body.price !== undefined ? Number(body.price) : Number(existing.price);
    const stockNum =
      body.stock !== undefined ? Number(body.stock) : existing.stock;
    const rawStatus =
      body.status !== undefined
        ? String(body.status ?? "").trim().toUpperCase() || "ACTIVE"
        : existing.status;
    const imageUrl =
      body.imageUrl !== undefined
        ? String(body.imageUrl ?? "").trim() || null
        : existing.imageUrl;
    const categoryIds = normalizeCategoryIds(body.categoryIds);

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
    if (!ALLOWED_STATUSES.has(rawStatus)) {
      return NextResponse.json(
        { error: "Status produk tidak valid (ACTIVE, DRAFT, INACTIVE)" },
        { status: 400 }
      );
    }
    if (imageUrl && !isValidImageUrl(imageUrl)) {
      return NextResponse.json(
        { error: "URL gambar produk tidak valid" },
        { status: 400 }
      );
    }

    if (storeId !== existing.storeId) {
      const store = await prisma.stores.findUnique({ where: { id: storeId } });
      if (!store) {
        return NextResponse.json(
          { error: "Toko tidak ditemukan" },
          { status: 404 }
        );
      }
    }

    if (categoryIds && categoryIds.length > 0) {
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

    let slug = existing.slug;
    if (name !== existing.name) {
      const baseSlug = toSlug(name) || "produk";
      let candidate = baseSlug;
      let counter = 1;
      while (
        await prisma.products.findFirst({
          where: { slug: candidate, NOT: { id: cleanId } },
        })
      ) {
        candidate = `${baseSlug}-${counter++}`;
      }
      slug = candidate;
    }

    const updated = await prisma.$transaction(async (tx) => {
      await tx.products.update({
        where: { id: cleanId },
        data: {
          storeId,
          name,
          slug,
          description,
          price: priceNum.toFixed(2),
          stock: stockNum,
          imageUrl,
          status: rawStatus,
          updatedAt: new Date(),
        },
      });

      if (categoryIds !== undefined) {
        await tx.product_categories.deleteMany({
          where: { productId: cleanId },
        });
        if (categoryIds.length > 0) {
          await tx.product_categories.createMany({
            data: categoryIds.map((categoryId) => ({
              productId: cleanId,
              categoryId,
            })),
            skipDuplicates: true,
          });
        }
      }

      return tx.products.findUnique({
        where: { id: cleanId },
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

    return NextResponse.json({
      id: updated!.id,
      storeId: updated!.storeId,
      name: updated!.name,
      slug: updated!.slug,
      description: updated!.description,
      price: Number(updated!.price),
      stock: updated!.stock,
      imageUrl: updated!.imageUrl,
      status: updated!.status,
      createdAt: updated!.createdAt,
      updatedAt: updated!.updatedAt,
      store: updated!.stores,
      categories: updated!.product_categories.map((pc) => pc.categories),
      categoryIds: updated!.product_categories.map((pc) => pc.categoryId),
    });
  } catch (error) {
    console.error("UPDATE /api/products/[id] error:", error);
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
    if (code === "P2025") {
      return NextResponse.json(
        { error: "Produk tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Gagal memperbarui produk" },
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
        { error: "ID produk tidak valid" },
        { status: 400 }
      );
    }

    const existing = await prisma.products.findUnique({
      where: { id: cleanId },
    });
    if (!existing) {
      return NextResponse.json(
        { error: "Produk tidak ditemukan" },
        { status: 404 }
      );
    }

    await prisma.products.delete({ where: { id: cleanId } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    const code = getPrismaCode(error);
    if (code === "P2025") {
      return NextResponse.json(
        { error: "Produk tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Gagal menghapus produk" },
      { status: 500 }
    );
  }
}