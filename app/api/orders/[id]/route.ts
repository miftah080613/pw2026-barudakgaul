
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ApiError, handle, readBody, requireApiUser } from "@/lib/api";
import { changeStatus } from "@/lib/orders";

type Ctx = {
  params: Promise<{ id: string }>;
};

// GET: Melihat detail pesanan.
// Admin dapat melihat semua pesanan,
// sedangkan user hanya dapat melihat pesanan miliknya.
export const GET = handle<Ctx>(async (_req, ctx) => {
  const { user } = await requireApiUser();
  const { id } = await ctx.params;

  const order = await prisma.order.findFirst({
    where: {
      id,
      ...(user.role === "admin" ? {} : { userId: user.id }),
    },
    include: {
      items: true,
    },
  });

  if (!order) {
    throw new ApiError(404, "Pesanan tidak ditemukan");
  }

  return NextResponse.json(order);
});

// PATCH: Mengubah status pesanan.
// Hanya admin yang diperbolehkan mengubah status.
export const PATCH = handle<Ctx>(async (req, ctx) => {
  const { user } = await requireApiUser();
  const { id } = await ctx.params;
  const body = await readBody(req);
  const status = body.status;

  if (user.role !== "admin") {
    throw new ApiError(
      403,
      "Hanya admin yang dapat mengubah status pesanan"
    );
  }

  if (typeof status !== "string") {
    throw new ApiError(400, "Status pesanan tidak valid");
  }

  const updatedOrder = await changeStatus(id, status, user);

  if (!updatedOrder) {
    throw new ApiError(404, "Pesanan tidak ditemukan");
  }

  return NextResponse.json(updatedOrder);
});
