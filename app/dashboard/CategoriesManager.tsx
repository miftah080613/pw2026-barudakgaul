
"use client";

import { useEffect, useState, type FormEvent } from "react";

type Category = {
  id: string;
  name: string;
  description?: string | null;
};

type CategoryForm = {
  name: string;
  description: string;
};

const emptyForm: CategoryForm = {
  name: "",
  description: "",
};

export function CategoriesManager() {
  const [items, setItems] = useState<Category[]>([]);
  const [form, setForm] = useState<CategoryForm>(emptyForm);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<CategoryForm>(emptyForm);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/categories", {
        cache: "no-store",
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || "Gagal mengambil data kategori.");
      }

      setItems(Array.isArray(data) ? data : data?.categories ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat kategori."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Nama kategori wajib diisi.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          description: form.description.trim() || null,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || "Gagal menambah kategori.");
      }

      setForm(emptyForm);
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal menambah kategori."
      );
    } finally {
      setSaving(false);
    }
  }

  function startEdit(item: Category) {
    setEditingId(item.id);

    setEditForm({
      name: item.name,
      description: item.description ?? "",
    });

    setError(null);
  }

  async function onSaveEdit(id: string) {
    if (!editForm.name.trim()) {
      setError("Nama kategori wajib diisi.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/categories/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: editForm.name.trim(),
          description: editForm.description.trim() || null,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || "Gagal mengedit kategori.");
      }

      setEditingId(null);
      setEditForm(emptyForm);
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal mengedit kategori."
      );
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(item: Category) {
    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus kategori "${item.name}"? Relasi kategori dengan produk akan dilepas, tetapi produk tetap dipertahankan.`
    );

    if (!confirmed) return;

    setError(null);
    setSaving(true);

    try {
      const res = await fetch(`/api/categories/${item.id}`, {
        method: "DELETE",
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || "Gagal menghapus kategori.");
      }

      if (editingId === item.id) {
        setEditingId(null);
        setEditForm(emptyForm);
      }

      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal menghapus kategori."
      );
    } finally {
      setSaving(false);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm(emptyForm);
    setError(null);
  }

  return (
    <section className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Kategori
        </h2>
        <p className="text-xs text-slate-500">
          {items.length} kategori tersedia
        </p>
      </div>

      <form onSubmit={onCreate} className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Nama Kategori
          </label>
          <input
            value={form.name}
            onChange={(e) =>
              setForm((current) => ({
                ...current,
                name: e.target.value,
              }))
            }
            placeholder="Contoh: Makanan Ringan"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0b4f3a] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Deskripsi Kategori
          </label>
          <textarea
            value={form.description}
            onChange={(e) =>
              setForm((current) => ({
                ...current,
                description: e.target.value,
              }))
            }
            placeholder="Jelaskan kategori produk..."
            rows={2}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0b4f3a] focus:bg-white"
          />
        </div>

        <button
          type="submit"
          disabled={saving || loading}
          className="rounded-xl bg-[#0b4f3a] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#093f2e] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Menyimpan..." : "Tambah Kategori"}
        </button>
      </form>

      {error && (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {error}
        </p>
      )}

      {loading ? (
        <p className="mt-4 text-sm text-slate-400">
          Memuat kategori...
        </p>
      ) : items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-400">
          Belum ada kategori.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 text-sm">
          {items.map((item) => {
            const isEditing = editingId === item.id;

            return (
              <li key={item.id} className="py-3">
                {isEditing ? (
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">
                        Nama Kategori
                      </label>
                      <input
                        value={editForm.name}
                        onChange={(e) =>
                          setEditForm((current) => ({
                            ...current,
                            name: e.target.value,
                          }))
                        }
                        required
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">
                        Deskripsi Kategori
                      </label>
                      <textarea
                        value={editForm.description}
                        onChange={(e) =>
                          setEditForm((current) => ({
                            ...current,
                            description: e.target.value,
                          }))
                        }
                        rows={2}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => onSaveEdit(item.id)}
                        className="rounded-lg bg-[#0b4f3a] px-3 py-2 text-xs font-medium text-white hover:bg-[#093f2e] disabled:opacity-50"
                      >
                        {saving ? "Menyimpan..." : "Simpan"}
                      </button>

                      <button
                        type="button"
                        disabled={saving}
                        onClick={cancelEdit}
                        className="rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-slate-800">
                        {item.name}
                      </p>

                      {item.description && (
                        <p className="mt-1 text-xs text-slate-500">
                          {item.description}
                        </p>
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
                        disabled={saving}
                        onClick={() => onDelete(item)}
                        className="rounded-lg px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
