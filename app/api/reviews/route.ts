import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ApiError, requireApiUser } from '@/lib/api';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId')?.trim();

    const reviews = await prisma.reviews.findMany({
      where: productId ? { productId } : undefined,
      orderBy: { createdAt: 'desc' },
      include: {
        products: {
          select: { id: true, name: true, slug: true },
        },
        user: {
          select: { id: true, name: true },
        },
      },
    });

    return NextResponse.json(reviews);
  } catch (error) {
    console.error('GET /api/reviews:', error);
    return NextResponse.json({ error: 'Gagal mengambil ulasan.' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireApiUser();
    const user = session.user;
    const body = await req.json();

    const productId = String(body?.productId ?? '').trim();
    const orderId = String(body?.orderId ?? '').trim();
    const rating = Number(body?.rating);

    const comment = typeof body?.comment === 'string' && body.comment.trim() ? body.comment.trim() : null;

    if (!productId || !orderId) {
      return NextResponse.json({ error: 'Produk dan pesanan wajib dipilih.' }, { status: 400 });
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating harus berupa angka 1 sampai 5.' }, { status: 400 });
    }

    if (comment && comment.length > 1000) {
      return NextResponse.json({ error: 'Komentar maksimal 1000 karakter.' }, { status: 400 });
    }

    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId: user.id,
        status: 'COMPLETED',
        items: {
          some: { productId },
        },
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'Produk tidak ditemukan dalam pesanan selesai milik Anda.' }, { status: 403 });
    }

    const existingReview = await prisma.reviews.findUnique({
      where: {
        productId_userId: {
          productId,
          userId: user.id,
        },
      },
    });

    if (existingReview) {
      return NextResponse.json({ error: 'Anda sudah memberikan ulasan untuk produk ini.' }, { status: 409 });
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
          select: { id: true, name: true, slug: true },
        },
        user: {
          select: { id: true, name: true },
        },
      },
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    // Menangani dua permintaan bersamaan untuk produk yang sama.
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
      return NextResponse.json({ error: 'Anda sudah memberikan ulasan untuk produk ini.' }, { status: 409 });
    }

    console.error('POST /api/reviews:', error);

    return NextResponse.json({ error: 'Gagal menyimpan ulasan.' }, { status: 500 });
  }
}
