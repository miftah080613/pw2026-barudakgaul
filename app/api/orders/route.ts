import { NextResponse } from "next/server";
import { handle, readBody, requireApiUser } from "@/lib/api";
import { createOrder, listOrders } from "@/lib/orders";

// GET /api/orders?cari=&status=&page=  (admin melihat semua pesanan)
export const GET = handle(async (req) => {
  const { user } = await requireApiUser();
  const query = new URL(req.url).searchParams;
  const result = await listOrders({
    userId: user.role === "admin" ? undefined : user.id,
    cari: query.get("cari") ?? undefined,
    status: query.get("status") ?? undefined,
    page: Number(query.get("page") ?? 1),
  });
  return NextResponse.json(result);
});

export const POST = handle(async (req) => {
  const { user } = await requireApiUser();
  const { order, created } = await createOrder(user.id, await readBody(req));
  return NextResponse.json(order, { status: created ? 201 : 200 });
});
