
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ApiError, requireApiUser } from "@/lib/api";

// GET: Mengambil daftar ulasan produk.
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId")?.trim();

    const reviews = await prisma.reviews.findMany({
      where: productId ? { productId } : undefined,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        products: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json(reviews);
  } catch (error) {
    console.error("GET /api/reviews:", error);

    return NextResponse.json(
      { error: "Gagal mengambil ulasan." },
      { status: 500 }
    );
  }
}

// POST: Membuat ulasan produk.
export async function POST(req: Request) {
  try {
    const session = await requireApiUser();
    const user = session.user;

    // Admin tidak diperbolehkan memberikan ulasan sebagai pembeli.
    if (user.role === "admin") {
      throw new ApiError(
        403,
        "Admin tidak diperbolehkan memberikan ulasan."
      );
    }

    const body = await req.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new ApiError(400, "Format data tidak valid.");
    }

    const productId =
      typeof body.productId === "string"
        ? body.productId.trim()
        : "";

    const orderId =
      typeof body.orderId === "string"
        ? body.orderId.trim()
        : "";

    const rating = Number(body.rating);

    const comment =
      typeof body.comment === "string"
        ? body.comment.trim() || null
        : null;

    if (!productId || !orderId) {
      throw new ApiError(
        400,
        "Produk dan pesanan wajib dipilih."
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new ApiError(
        400,
        "Rating harus berupa angka 1 sampai 5."
      );
    }

    if (comment && comment.length > 1000) {
      throw new ApiError(
        400,
        "Komentar maksimal 1000 karakter."
      );
    }

    // Memastikan produk terdapat dalam pesanan selesai milik user.
    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId: user.id,
        status: "COMPLETED",
        items: {
          some: {
            productId,
          },
        },
      },
    });

    if (!order) {
      throw new ApiError(
        403,
        "Produk tidak ditemukan dalam pesanan selesai milik Anda."
      );
    }

    // Memastikan user belum pernah memberikan ulasan produk tersebut.
    const existingReview = await prisma.reviews.findUnique({
      where: {
        productId_userId: {
          productId,
          userId: user.id,
        },
      },
    });

    if (existingReview) {
      throw new ApiError(
        409,
        "Anda sudah memberikan ulasan untuk produk ini."
      );
    }

    const saved = await prisma.reviews.create({
      data: {
        id: crypto.randomUUID(),
        productId,
        userId: user.id,
        rating,
        comment,
      },
      include: {
        products: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    // Mencegah ulasan ganda ketika ada permintaan bersamaan.
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        {
          error: "Anda sudah memberikan ulasan untuk produk ini.",
        },
        { status: 409 }
      );
    }

    console.error("POST /api/reviews:", error);

    return NextResponse.json(
      { error: "Gagal menyimpan ulasan." },
      { status: 500 }
    );
  }
}
