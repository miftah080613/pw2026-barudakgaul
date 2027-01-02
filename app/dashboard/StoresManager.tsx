
"use client";

import { useEffect, useState } from "react";

type Store = {
  id: string;
  name: string;
  description?: string | null;
  address?: string | null;
};

export function StoresManager() {
  const [store, setStore] = useState<Store | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStore() {
      try {
        const res = await fetch("/api/stores", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Gagal memuat data toko.");
        }

        const data = await res.json();
        const stores: Store[] = Array.isArray(data)
          ? data
          : data.stores ?? [];

        const mainStore = stores.find(
          (item) => item.name === "UMKM BarudakGaul"
        );

        setStore(mainStore ?? null);
      } catch {
        setError("Gagal memuat informasi toko.");
      } finally {
        setLoading(false);
      }
    }

    loadStore();
  }, []);

  return (
    <section className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Informasi Toko
        </h2>
        <p className="text-xs text-slate-500">
          Toko utama marketplace PALUGADA
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-slate-400">
          Memuat informasi toko...
        </p>
      ) : error ? (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {error}
        </p>
      ) : store ? (
        <div className="rounded-xl border border-emerald-950/10 bg-[#faf7ef] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b4f3a] text-white">
              <span className="text-lg font-semibold">P</span>
            </div>

            <div>
              <h3 className="font-semibold text-[#0b4f3a]">
                {store.name}
              </h3>
              <p className="text-xs text-slate-500">
                Toko utama
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {store.description || "Toko produk unggulan UMKM lokal."}
          </p>

          {store.address && (
            <p className="mt-2 text-xs text-slate-500">
              Lokasi: {store.address}
            </p>
          )}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          Data toko UMKM BarudakGaul belum ditemukan.
        </p>
      )}
    </section>
  );
}
