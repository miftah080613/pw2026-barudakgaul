// API publik: https://github.com/emsifa/api-wilayah-indonesia
const BASE =
  process.env.WILAYAH_API_URL || "https://emsifa.github.io/api-wilayah-indonesia";

export type Wilayah = { id: string; name: string };
export const LEVELS = ["provinces", "regencies", "districts", "villages"] as const;
export type Level = (typeof LEVELS)[number];

export async function getWilayah(level: Level, parent?: string): Promise<Wilayah[]> {
  if (level !== "provinces" && !/^\d{2,10}$/.test(parent ?? "")) return [];
  const path = level === "provinces" ? "provinces" : `${level}/${parent}`;
  const res = await fetch(`${BASE}/api/${path}.json`, {
    next: { revalidate: 86400 }, // data wilayah jarang berubah, simpan 1 hari
    signal: AbortSignal.timeout(10_000),
  });
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`API wilayah gagal (${res.status})`);
  return res.json();
}
