
import { NextResponse } from "next/server";
import { ApiError, handle, readBody, requireApiUser } from "@/lib/api";
import { createOrder, listOrders } from "@/lib/orders";

// GET /api/orders?cari=&status=&page=
// Admin melihat semua pesanan, user hanya melihat pesanan miliknya.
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

// POST: Membuat pesanan melalui checkout.
export const POST = handle(async (req) => {
  const { user } = await requireApiUser();

  // Admin tidak diperbolehkan melakukan checkout.
  if (user.role === "admin") {
    throw new ApiError(
      403,
      "Admin tidak diperbolehkan melakukan checkout"
    );
  }

  const body = await readBody(req);

  const { order, created } = await createOrder(user.id, body);

  return NextResponse.json(order, {
    status: created ? 201 : 200,
  });
});
