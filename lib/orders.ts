import crypto from "node:crypto";
import { prisma } from "./prisma";
import { ApiError } from "./api";
import { getWilayah, type Level } from "./wilayah";
import { SHIPPING_COST } from "./shipping";
import { isOrderStatus, nextStatuses } from "./order-status";

function text(body: Record<string, unknown>, key: string, label: string, min: number, max: number) {
  const value = typeof body[key] === "string" ? (body[key] as string).trim() : "";
  if (value.length < min || value.length > max) {
    throw new ApiError(400, `${label} wajib diisi (${min}-${max} karakter)`);
  }
  return value;
}

// Nama wilayah diambil dari API, bukan dari browser, supaya tidak bisa dipalsukan.
async function findWilayah(level: Level, id: string, parent: string | undefined, label: string) {
  const list = await getWilayah(level, parent).catch(() => {
    throw new ApiError(502, "Data wilayah tidak bisa diambil, coba lagi");
  });
  const found = list.find((item) => item.id === id);
  if (!found) throw new ApiError(400, `${label} tidak valid`);
  return found.name;
}

async function validateCheckout(body: Record<string, unknown>) {
  // Kunci dari browser dipakai sebagai id pesanan (unik di database).
  const checkoutKey = text(body, "checkoutKey", "Kunci checkout", 36, 36);
  if (!/^[0-9a-f-]{36}$/i.test(checkoutKey)) throw new ApiError(400, "Kunci checkout tidak valid");
  const recipientName = text(body, "recipientName", "Nama penerima", 3, 100);
  const phone = text(body, "phone", "Nomor HP", 9, 15);
  if (!/^(\+62|62|0)8\d{7,11}$/.test(phone)) {
    throw new ApiError(400, "Nomor HP tidak valid, contoh 081234567890");
  }
  const addressDetail = text(body, "addressDetail", "Alamat lengkap", 10, 300);
  const postalCode = text(body, "postalCode", "Kode pos", 5, 5);
  if (!/^\d{5}$/.test(postalCode)) throw new ApiError(400, "Kode pos harus 5 angka");
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 300) || null : null;

  const provinceId = text(body, "provinceId", "Provinsi", 2, 10);
  const regencyId = text(body, "regencyId", "Kabupaten/kota", 2, 10);
  const districtId = text(body, "districtId", "Kecamatan", 2, 10);
  const villageId = text(body, "villageId", "Kelurahan/desa", 2, 10);

  const provinceName = await findWilayah("provinces", provinceId, undefined, "Provinsi");
  const regencyName = await findWilayah("regencies", regencyId, provinceId, "Kabupaten/kota");
  const districtName = await findWilayah("districts", districtId, regencyId, "Kecamatan");
  const villageName = await findWilayah("villages", villageId, districtId, "Kelurahan/desa");

  return {
    checkoutKey,
    address: {
      recipientName,
      phone,
      postalCode,
      address: addressDetail,
      notes: note,
      province: provinceName,
      city: regencyName,
      district: districtName,
      village: villageName,
    },
  };
}

export async function createOrder(userId: string, body: Record<string, unknown>) {
  // Anti pesanan ganda (1): kunci yang sama mengembalikan pesanan yang sama.
  const findExisting = () =>
    prisma.order.findFirst({
      where: { userId, id: String(body.checkoutKey ?? "") },
    });
  const existing = await findExisting();
  if (existing) return { order: existing, created: false };

  const { checkoutKey, address } = await validateCheckout(body);

  try {
    const order = await prisma.$transaction(
      async (tx) => {
        const cart = await tx.cartItem.findMany({
          where: { cart: { userId } },
          include: { product: true },
          orderBy: { productId: "asc" },
        });
        if (cart.length === 0) throw new ApiError(400, "Keranjang kosong");

        // Anti pesanan ganda (2): item diklaim dulu. Request lain yang
        // berbarengan akan mendapat count 0 lalu dibatalkan.
        const removed = await tx.cartItem.deleteMany({
          where: { id: { in: cart.map((item) => item.id) } },
        });
        if (removed.count !== cart.length) {
          throw new ApiError(409, "Keranjang sedang diproses, muat ulang halaman");
        }

        const lines = [];
        for (const item of cart) {
          const product = item.product;
          // Stok dikurangi hanya jika masih cukup (aman dari rebutan stok).
          const updated = await tx.products.updateMany({
            where: { id: product.id, status: "ACTIVE", stock: { gte: item.quantity } },
            data: { stock: { decrement: item.quantity }, updatedAt: new Date() },
          });
          if (updated.count === 0) {
            throw new ApiError(409, `Stok ${product.name} tidak cukup`);
          }
          const price = Number(product.price);
          lines.push({
            productId: product.id,
            productName: product.name,
            unitPrice: price,
            quantity: item.quantity,
            lineTotal: price * item.quantity,
          });
        }

        const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
        if (Number(body.expectedSubtotal) !== subtotal) {
          throw new ApiError(409, "Harga atau isi keranjang berubah, muat ulang halaman");
        }

        const day = new Date().toISOString().slice(0, 10).replaceAll("-", "");
        return tx.order.create({
          data: {
            id: checkoutKey,
            orderNumber: `ORD-${day}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
            userId,
            ...address,
            subtotal,
            shippingCost: SHIPPING_COST,
            total: subtotal + SHIPPING_COST,
            items: { create: lines },
          },
        });
      },
      { maxWait: 10_000, timeout: 20_000 },
    );
    return { order, created: true };
  } catch (error) {
    // Kalau request kembar menang lebih dulu, kembalikan pesanannya.
    const twin = await findExisting();
    if (twin) return { order: twin, created: false };
    throw error;
  }
}

export async function changeStatus(
  id: string,
  to: unknown,
  actor: { id: string; role?: string | null },
) {
  if (!isOrderStatus(to)) throw new ApiError(400, "Status tidak dikenal");
  const isAdmin = actor.role === "admin";

  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });
  // Pesanan orang lain dijawab 404 agar keberadaannya tidak bocor.
  if (!order || (!isAdmin && order.userId !== actor.id)) {
    throw new ApiError(404, "Pesanan tidak ditemukan");
  }
  if (!nextStatuses(order.status, isAdmin).includes(to)) {
    if (!isAdmin && nextStatuses(order.status, true).includes(to)) {
      throw new ApiError(403, "Hanya admin yang boleh mengubah ke status ini");
    }
    throw new ApiError(400, "Perubahan status tidak diperbolehkan");
  }

  await prisma.$transaction(
    async (tx) => {
      const updated = await tx.order.updateMany({
        where: { id, status: order.status },
        data: { status: to },
      });
      if (updated.count === 0) throw new ApiError(409, "Status sudah berubah, muat ulang");

      if (to === "CANCELLED") {
        for (const item of order.items) {
          await tx.products.updateMany({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity }, updatedAt: new Date() },
          });
        }
      }
    },
    { maxWait: 10_000, timeout: 20_000 },
  );

  return prisma.order.findUnique({ where: { id }, include: { items: true } });
}

export async function listOrders(options: {
  userId?: string; // kosong = semua pesanan (admin)
  cari?: string;
  status?: string;
  page?: number;
}) {
  const perPage = 10;
  const page = Number.isInteger(options.page) && options.page! > 0 ? options.page! : 1;
  const cari = options.cari?.trim();
  const where = {
    ...(options.userId ? { userId: options.userId } : {}),
    ...(isOrderStatus(options.status) ? { status: options.status } : {}),
    ...(cari
      ? {
          OR: [
            { orderNumber: { contains: cari, mode: "insensitive" as const } },
            { recipientName: { contains: cari, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };
  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * perPage,
      take: perPage,
    }),
    prisma.order.count({ where }),
  ]);
  return { orders, page, totalPages: Math.max(1, Math.ceil(total / perPage)), total };
}
