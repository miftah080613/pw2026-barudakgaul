import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ApiError, requireApiUser } from '@/lib/api';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(req: Request, context: RouteContext) {
  try {
    const session = await requireApiUser();

    if (session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Hanya admin yang dapat mengedit ulasan.' }, { status: 403 });
    }

    const { id } = await context.params;
    const body = await req.json();

    const rating = Number(body?.rating);
    const comment = typeof body?.comment === 'string' && body.comment.trim() ? body.comment.trim() : null;

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating harus angka 1 sampai 5.' }, { status: 400 });
    }

    if (comment && comment.length > 1000) {
      return NextResponse.json({ error: 'Komentar maksimal 1000 karakter.' }, { status: 400 });
    }

    const existing = await prisma.reviews.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Ulasan tidak ditemukan.' }, { status: 404 });
    }

    const updated = await prisma.reviews.update({
      where: { id },
      data: { rating, comment },
      include: {
        products: {
          select: { id: true, name: true, slug: true },
        },
        user: {
          select: { id: true, name: true },
        },
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error('PATCH /api/reviews/[id]:', error);

    return NextResponse.json({ error: 'Gagal mengedit ulasan.' }, { status: 500 });
  }
}

export async function DELETE(_req: Request, context: RouteContext) {
  try {
    const session = await requireApiUser();

    if (session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Hanya admin yang dapat menghapus ulasan.' }, { status: 403 });
    }

    const { id } = await context.params;

    const existing = await prisma.reviews.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Ulasan tidak ditemukan.' }, { status: 404 });
    }

    await prisma.reviews.delete({
      where: { id },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error('DELETE /api/reviews/[id]:', error);

    return NextResponse.json({ error: 'Gagal menghapus ulasan.' }, { status: 500 });
  }
}
