
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ApiError, handle, readBody, requireApiUser } from "@/lib/api";

type Ctx = {
  params: Promise<{ id: string }>;
};

// Memastikan item keranjang hanya bisa diakses pemiliknya.
async function ownItem(ctx: Ctx, userId: string) {
  const { id } = await ctx.params;

  const item = await prisma.cartItem.findFirst({
    where: {
      id,
      cart: { userId },
    },
    include: {
      product: true,
    },
  });

  if (!item) {
    throw new ApiError(404, "Item keranjang tidak ditemukan");
  }

  return item;
}

// Memperbarui jumlah barang di keranjang.
export const PATCH = handle<Ctx>(async (req, ctx) => {
  const { user } = await requireApiUser();

  if (user.role === "admin") {
    throw new ApiError(403, "Admin tidak memiliki akses keranjang belanja");
  }

  const item = await ownItem(ctx, user.id);

  if (item.product.status !== "ACTIVE") {
    throw new ApiError(400, "Produk sudah tidak tersedia");
  }

  const body = await readBody(req);
  const quantity = body.quantity;

  if (
    typeof quantity !== "number" ||
    !Number.isSafeInteger(quantity) ||
    quantity < 1
  ) {
    throw new ApiError(
      400,
      "Jumlah harus berupa angka bulat minimal 1"
    );
  }

  if (quantity > item.product.stock) {
    throw new ApiError(400, `Stok hanya ${item.product.stock}`);
  }

  const updated = await prisma.cartItem.update({
    where: {
      id: item.id,
    },
    data: {
      quantity,
    },
  });

  return NextResponse.json(updated);
});

// Menghapus barang dari keranjang.
export const DELETE = handle<Ctx>(async (_req, ctx) => {
  const { user } = await requireApiUser();

  if (user.role === "admin") {
    throw new ApiError(403, "Admin tidak memiliki akses keranjang belanja");
  }

  const item = await ownItem(ctx, user.id);

  await prisma.cartItem.delete({
    where: {
      id: item.id,
    },
  });

  return NextResponse.json({
    message: "Produk berhasil dihapus dari keranjang",
  });
});
