import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId")?.trim();

    const reviews = await prisma.reviews.findMany({
      where: productId ? { productId } : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        products: { select: { id: true, name: true, slug: true } },
        user: { select: { id: true, name: true } },
      },
    });

    return NextResponse.json(reviews);
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil ulasan", detail: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const productId = String(body?.productId ?? "").trim();
    const rating = Number(body?.rating);
    const comment =
      typeof body?.comment === "string" && body.comment.trim()
        ? body.comment.trim()
        : null;

    if (!productId) {
      return NextResponse.json(
        { error: "Produk wajib dipilih" },
        { status: 400 }
      );
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Rating harus bilangan bulat 1 sampai 5" },
        { status: 400 }
      );
    }

    const product = await prisma.products.findUnique({ where: { id: productId } });
    if (!product) {
      return NextResponse.json(
        { error: "Produk tidak ditemukan" },
        { status: 404 }
      );
    }

    const actor =
      (body?.userId
        ? await prisma.user.findUnique({ where: { id: String(body.userId) } })
        : null) ?? (await prisma.user.findFirst());

    if (!actor) {
      return NextResponse.json(
        { error: "User tidak ditemukan" },
        { status: 400 }
      );
    }

    const saved = await prisma.reviews.upsert({
      where: {
        productId_userId: {
          productId,
          userId: actor.id,
        },
      },
      update: {
        rating,
        comment,
      },
      create: {
        id: crypto.randomUUID(),
        productId,
        userId: actor.id,
        rating,
        comment,
      },
      include: {
        products: { select: { id: true, name: true, slug: true } },
        user: { select: { id: true, name: true } },
      },
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan ulasan", detail: String(error) },
      { status: 500 }
    );
  }
}