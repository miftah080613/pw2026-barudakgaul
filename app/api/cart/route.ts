import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ApiError, handle, readBody, requireApiUser } from '@/lib/api';
import { getCart } from '@/lib/cart';

export const GET = handle(async () => {
  const { user } = await requireApiUser();

  if (user.role === 'admin') {
    throw new ApiError(403, 'Admin tidak memiliki akses keranjang belanja');
  }

  return NextResponse.json(await getCart(user.id));
});

export const POST = handle(async (req) => {
  const { user } = await requireApiUser();

  if (user.role === 'admin') {
    throw new ApiError(403, 'Admin tidak diperbolehkan menambahkan produk ke keranjang');
  }

  const body = await readBody(req);
  const productId = typeof body.productId === 'string' ? body.productId : '';
  const quantity = Number(body.quantity ?? 1);

  if (!productId) {
    throw new ApiError(400, 'Produk wajib dipilih');
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new ApiError(400, 'Jumlah harus bilangan bulat minimal 1');
  }

  const product = await prisma.products.findUnique({
    where: { id: productId },
  });

  if (!product || product.status !== 'ACTIVE') {
    throw new ApiError(404, 'Produk tidak ditemukan');
  }

  const cart = await prisma.cart.upsert({
    where: { userId: user.id },
    create: { userId: user.id },
    update: {},
  });

  const where = {
    cartId_productId: {
      cartId: cart.id,
      productId,
    },
  };

  const current = await prisma.cartItem.findUnique({ where });

  if ((current?.quantity ?? 0) + quantity > product.stock) {
    throw new ApiError(400, `Stok hanya ${product.stock}`);
  }

  const item = await prisma.cartItem.upsert({
    where,
    create: { cartId: cart.id, productId, quantity },
    update: { quantity: { increment: quantity } },
  });

  return NextResponse.json(item, { status: 201 });
});
