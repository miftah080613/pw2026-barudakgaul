import { prisma } from "./prisma";

export async function getCart(userId: string) {
  const rows = await prisma.cartItem.findMany({
    where: { cart: { userId } },
    orderBy: { createdAt: "asc" },
    include: { product: true },
  });

  // Decimal tidak bisa dikirim ke Client Component, jadi diubah ke number.
  const items = rows.map((row) => {
    const price = Number(row.product.price);
    return {
      id: row.id,
      productId: row.productId,
      name: row.product.name,
      slug: row.product.slug,
      imageUrl: row.product.imageUrl,
      stock: row.product.stock,
      available: row.product.status === "ACTIVE",
      price,
      quantity: row.quantity,
      subtotal: price * row.quantity,
    };
  });

  return { items, subtotal: items.reduce((sum, item) => sum + item.subtotal, 0) };
}

export type CartItem = Awaited<ReturnType<typeof getCart>>["items"][number];
