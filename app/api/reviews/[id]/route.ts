import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_req: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const cleanId = String(id ?? "").trim();
    if (!cleanId) {
      return NextResponse.json(
        { error: "ID ulasan tidak valid" },
        { status: 400 }
      );
    }

    const existing = await prisma.reviews.findUnique({ where: { id: cleanId } });
    if (!existing) {
      return NextResponse.json(
        { error: "Ulasan tidak ditemukan" },
        { status: 404 }
      );
    }

    await prisma.reviews.delete({ where: { id: cleanId } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/reviews/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus ulasan", detail: String(error) },
      { status: 500 }
    );
  }
}