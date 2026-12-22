"use client";

import { useEffect, useState } from "react";

type Review = { id: string; rating?: number; comment?: string | null };

export function ReviewsManager() {
  const [items, setItems] = useState<Review[]>([]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState("5");
  const [editComment, setEditComment] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/reviews", { cache: "no-store" });
      if (res.status === 401) {
        setError("Sesi belum terbaca (401).");
        setItems([]);
        return;
      }
      const data = await res.json();
      setItems(Array.isArray(data) ? data : data.reviews ?? []);
    } catch {
      setError("Gagal memuat ulasan.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(item: Review) {
    setEditingId(item.id);
    setEditRating(String(item.rating ?? 5));
    setEditComment(item.comment ?? "");
    setError(null);
  }

  async function onSaveEdit(id: string) {
    setError(null);
    const parsedRating = Math.max(1, Math.min(5, Number(editRating) || 5));
    const res = await fetch(`/api/reviews/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rating: parsedRating,
        comment: editComment.trim() || null,
      }),
    });
    if (!res.ok) {
      setError(`Gagal mengedit ulasan (${res.status}).`);
      return;
    }
    setEditingId(null);
    await load();
  }

  async function onDelete(id: string) {
    const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    if (res.ok) await load();
  }

  return (
    <section className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">Ulasan</h2>
        <p className="text-xs text-slate-500">{items.length} ulasan masuk</p>
      </div>

      {error && (
        <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">{error}</p>
      )}

      {loading ? (
        <p className="text-sm text-slate-400">Memuat ulasan...</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-slate-400">Belum ada ulasan.</p>
      ) : (
        <ul className="divide-y divide-slate-100 text-sm">
          {items.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                {isEditing ? (
                  <>
                    <div className="flex flex-1 flex-wrap gap-2">
                      <select
                        value={editRating}
                        onChange={(e) => setEditRating(e.target.value)}
                        className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900"
                      >
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>
                            ★ {n}
                          </option>
                        ))}
                      </select>
                      <input
                        value={editComment}
                        onChange={(e) => setEditComment(e.target.value)}
                        placeholder="Komentar ulasan"
                        className="min-w-48 flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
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
                    <div className="space-y-0.5">
                      {typeof item.rating === "number" && (
                        <p className="text-xs font-semibold text-amber-600">
                          {"★".repeat(Math.max(1, Math.min(5, item.rating)))} ({item.rating}/5)
                        </p>
                      )}
                      <p className="text-slate-700">{item.comment ?? "(tanpa komentar)"}</p>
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