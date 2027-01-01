import { NextResponse } from "next/server";
import { ApiError, handle } from "@/lib/api";
import { getWilayah, LEVELS, type Level } from "@/lib/wilayah";

type Ctx = { params: Promise<{ level: string }> };

// GET /api/wilayah/regencies?parent=32
export const GET = handle<Ctx>(async (req, ctx) => {
  const { level } = await ctx.params;
  if (!LEVELS.includes(level as Level)) throw new ApiError(404, "Level wilayah tidak dikenal");
  const parent = new URL(req.url).searchParams.get("parent") ?? undefined;
  if (level !== "provinces" && !/^\d{2,10}$/.test(parent ?? "")) {
    throw new ApiError(400, "Parameter parent tidak valid");
  }
  const data = await getWilayah(level as Level, parent).catch(() => {
    throw new ApiError(502, "Data wilayah tidak bisa diambil");
  });
  return NextResponse.json(data);
});
