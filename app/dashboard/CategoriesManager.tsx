  "use client";

  import { useEffect, useState, type FormEvent } from "react";

  type Category = { id: string; name: string };

  export function CategoriesManager() {
    const [items, setItems] = useState<Category[]>([]);
    const [name, setName] = useState("");

    const [editingId, setEditingId] = useState<string | null>(null);
    const [editName, setEditName] = useState("");

    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/categories", { cache: "no-store" });
        if (res.status === 401) {
          setError("Sesi belum terbaca (401).");
          setItems([]);
          return;
        }
        const data = await res.json();
        setItems(Array.isArray(data) ? data : data.categories ?? []);
      } catch {
        setError("Gagal memuat kategori.");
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
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!res.ok) {
        setError(`Gagal menambah kategori (${res.status}).`);
        return;
      }
      setName("");
      await load();
    }

    function startEdit(item: Category) {
      setEditingId(item.id);
      setEditName(item.name);
      setError(null);
    }

    async function onSaveEdit(id: string) {
      if (!editName.trim()) return;
      setError(null);
      const res = await fetch(`/api/categories/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editName.trim() }),
      });
      if (!res.ok) {
        setError(`Gagal mengedit kategori (${res.status}).`);
        return;
      }
      setEditingId(null);
      await load();
    }

    async function onDelete(id: string) {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      if (res.ok) await load();
    }

    return (
      <section className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">Kategori</h2>
          <p className="text-xs text-slate-500">{items.length} kategori tersedia</p>
        </div>

        <form onSubmit={onCreate} className="flex flex-col gap-2.5 sm:flex-row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama kategori baru"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0b4f3a] focus:bg-white"
          />
          <button className="shrink-0 rounded-xl bg-[#0b4f3a] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#093f2e]">
            Tambah
          </button>
        </form>

        {error && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">{error}</p>
        )}

        {loading ? (
          <p className="mt-4 text-sm text-slate-400">Memuat kategori...</p>
        ) : items.length === 0 ? (
          <p className="mt-4 text-sm text-slate-400">Belum ada kategori.</p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100 text-sm">
            {items.map((item) => {
              const isEditing = editingId === item.id;
              return (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  {isEditing ? (
                    <>
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="min-w-48 flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                      />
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
                      <span className="font-medium text-slate-800">{item.name}</span>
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