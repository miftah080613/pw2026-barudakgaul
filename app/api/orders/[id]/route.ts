import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ApiError, handle, readBody, requireApiUser } from '@/lib/api';
import { changeStatus } from '@/lib/orders';


type Ctx = {
  params: Promise<{ id: string }>;
};

export const GET = handle<Ctx>(async (_req, ctx) => {
  const { user } = await requireApiUser();
  const { id } = await ctx.params;

  const order = await prisma.order.findFirst({
    where: {
      id,
      ...(user.role === 'admin' ? {} : { userId: user.id }),
    },
    include: {
      items: true,
    },
  });

  if (!order) {
    throw new ApiError(404, 'Pesanan tidak ditemukan');
  }

  return NextResponse.json(order);
});

export const PATCH = handle<Ctx>(async (req, ctx) => {
  const { user } = await requireApiUser();
  const { id } = await ctx.params;
  const { status } = await readBody(req);

  if (user.role !== 'admin') {
    throw new ApiError(403, 'Hanya admin yang dapat mengubah status pesanan');
  }

  if (typeof status !== 'string') {
    throw new ApiError(400, 'Status pesanan tidak valid');
  }

  const updatedOrder = await changeStatus(id, status, user);

  return NextResponse.json(updatedOrder);
});
