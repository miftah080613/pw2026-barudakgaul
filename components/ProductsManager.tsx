"use client";

import { useEffect, useState, type FormEvent } from "react";

type Product = { id: string; name: string; price?: number | null };

export function ProductsManager() {
  const [items, setItems] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (res.status === 401) {
        setError("Sesi belum terbaca (401).");
        setItems([]);
        return;
      }
      const data = await res.json();
      setItems(Array.isArray(data) ? data : data.products ?? []);
    } catch {
      setError("Gagal memuat produk.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setError(null);
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), price: Number(price) || 0 }),
    });
    if (!res.ok) {
      setError(`Gagal menambah produk (${res.status}).`);
      return;
    }
    setName("");
    setPrice("");
    await load();
  }

  function startEdit(item: Product) {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(item.price != null ? String(item.price) : "");
    setError(null);
  }

  async function onSaveEdit(id: string) {
    if (!editName.trim()) return;
    setError(null);
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editName.trim(),
        price: Number(editPrice) || 0,
      }),
    });
    if (!res.ok) {
      setError(`Gagal mengedit produk (${res.status}).`);
      return;
    }
    setEditingId(null);
    await load();
  }

  async function onDelete(id: string) {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) await load();
  }

  return (
    <section className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">Produk</h2>
        <p className="text-xs text-slate-500">{items.length} produk aktif</p>
      </div>

      <form onSubmit={onCreate} className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_180px_auto]">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama produk"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0b4f3a] focus:bg-white"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Harga (Rp)"
          type="number"
          min={0}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0b4f3a] focus:bg-white"
        />
        <button className="rounded-xl bg-[#0b4f3a] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#093f2e]">
          Tambah
        </button>
      </form>

      {error && (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">{error}</p>
      )}

      {loading ? (
        <p className="mt-4 text-sm text-slate-400">Memuat produk...</p>
      ) : items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-400">Belum ada produk.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 text-sm">
          {items.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                {isEditing ? (
                  <>
                    <div className="flex flex-1 flex-wrap gap-2">
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="min-w-44 flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                      />
                      <input
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        type="number"
                        min={0}
                        className="w-32 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSaveEdit(item.id)}
                        className="rounded-lg bg-[#0b4f3a] px-3 py-1 text-xs font-medium text-white hover:bg-[#093f2e]"
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
                      >
                        Batal
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-medium text-slate-800">{item.name}</span>
                      {typeof item.price === "number" && (
                        <span className="text-xs font-medium text-emerald-800">
                          Rp{item.price.toLocaleString("id-ID")}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="rounded-lg px-2.5 py-1 text-xs font-medium text-emerald-800 transition hover:bg-emerald-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        className="rounded-lg px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                      >
                        Hapus
                      </button>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}