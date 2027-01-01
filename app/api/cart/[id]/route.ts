import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ApiError, handle, readBody, requireApiUser } from "@/lib/api";

type Ctx = { params: Promise<{ id: string }> };

// Selalu filter userId, supaya keranjang orang lain tidak bisa diubah.
async function ownItem(ctx: Ctx, userId: string) {
  const { id } = await ctx.params;
  const item = await prisma.cartItem.findFirst({
    where: { id, cart: { userId } },
    include: { product: true },
  });
  if (!item) throw new ApiError(404, "Item keranjang tidak ditemukan");
  return item;
}

export const PATCH = handle<Ctx>(async (req, ctx) => {
  const { user } = await requireApiUser();
  const item = await ownItem(ctx, user.id);
  const quantity = Number((await readBody(req)).quantity);
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new ApiError(400, "Jumlah harus bilangan bulat minimal 1");
  }
  if (quantity > item.product.stock) {
    throw new ApiError(400, `Stok hanya ${item.product.stock}`);
  }
  const updated = await prisma.cartItem.update({
    where: { id: item.id },
    data: { quantity },
  });
  return NextResponse.json(updated);
});

export const DELETE = handle<Ctx>(async (_req, ctx) => {
  const { user } = await requireApiUser();
  const item = await ownItem(ctx, user.id);
  await prisma.cartItem.delete({ where: { id: item.id } });
  return NextResponse.json({ message: "Produk dihapus dari keranjang" });
});
