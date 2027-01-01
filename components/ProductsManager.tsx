
"use client";

import { useEffect, useState, type FormEvent } from "react";

type Store = {
  id: string;
  name: string;
};

type Category = {
  id: string;
  name: string;
};

type Product = {
  id: string;
  name: string;
  price?: number | null;
  description?: string | null;
  stock?: number;
  storeId?: string;
  status?: string;
  imageUrl?: string | null;
  categories?: Category[];
  categoryIds?: string[];
};

type EditForm = {
  name: string;
  description: string;
  price: string;
  stock: string;
  categoryIds: string[];
  status: string;
  imageUrl: string;
};

const emptyEditForm: EditForm = {
  name: "",
  description: "",
  price: "",
  stock: "0",
  categoryIds: [],
  status: "ACTIVE",
  imageUrl: "",
};

export function ProductsManager() {
  const [items, setItems] = useState<Product[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [storeId, setStoreId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [status, setStatus] = useState("ACTIVE");
  const [imageUrl, setImageUrl] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EditForm>(emptyEditForm);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const [productRes, storeRes, categoryRes] = await Promise.all([
        fetch("/api/products", { cache: "no-store" }),
        fetch("/api/stores", { cache: "no-store" }),
        fetch("/api/categories", { cache: "no-store" }),
      ]);

      if (!productRes.ok || !storeRes.ok || !categoryRes.ok) {
        throw new Error("Gagal mengambil data produk, toko, atau kategori.");
      }

      const [productData, storeData, categoryData] = await Promise.all([
        productRes.json(),
        storeRes.json(),
        categoryRes.json(),
      ]);

      const productList = Array.isArray(productData)
        ? productData
        : productData.products ?? [];

      const storeList = Array.isArray(storeData)
        ? storeData
        : storeData.stores ?? [];

      const categoryList = Array.isArray(categoryData)
        ? categoryData
        : categoryData.categories ?? [];

      setItems(productList);
      setStores(storeList);
      setCategories(categoryList);

      if (!storeId && storeList.length > 0) {
        setStoreId(storeList[0].id);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat data."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // Memuat data ketika komponen pertama kali dibuka.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!storeId) {
      setError("Toko utama belum tersedia.");
      return;
    }

    if (!name.trim() || !description.trim()) {
      setError("Nama dan deskripsi produk wajib diisi.");
      return;
    }

    const priceNumber = Number(price);
    const stockNumber = Number(stock);

    if (!Number.isFinite(priceNumber) || priceNumber < 0) {
      setError("Harga produk tidak valid.");
      return;
    }

    if (!Number.isInteger(stockNumber) || stockNumber < 0) {
      setError("Stok harus berupa bilangan bulat minimal 0.");
      return;
    }

    setSaving(true);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          storeId,
          name: name.trim(),
          description: description.trim(),
          price: priceNumber,
          stock: stockNumber,
          categoryIds,
          status,
          imageUrl: imageUrl.trim() || null,
        }),
      });

      const result = await res.json().catch(() => null);

      if (!res.ok) {
        setError(
          result?.error || `Gagal menambah produk (${res.status}).`
        );
        return;
      }

      setName("");
      setDescription("");
      setPrice("");
      setStock("0");
      setCategoryIds([]);
      setStatus("ACTIVE");
      setImageUrl("");

      await load();
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  function startEdit(item: Product) {
    setEditingId(item.id);

    setEditForm({
      name: item.name,
      description: item.description ?? "",
      price: item.price != null ? String(item.price) : "",
      stock: String(item.stock ?? 0),
      categoryIds:
        item.categoryIds ??
        item.categories?.map((category) => category.id) ??
        [],
      status: item.status ?? "ACTIVE",
      imageUrl: item.imageUrl ?? "",
    });

    setError(null);
  }

  function updateEditField<K extends keyof EditForm>(
    field: K,
    value: EditForm[K]
  ) {
    setEditForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function toggleEditCategory(id: string) {
    setEditForm((current) => ({
      ...current,
      categoryIds: current.categoryIds.includes(id)
        ? current.categoryIds.filter((categoryId) => categoryId !== id)
        : [...current.categoryIds, id],
    }));
  }

  async function onSaveEdit(id: string) {
    const trimmedName = editForm.name.trim();
    const trimmedDescription = editForm.description.trim();
    const priceNumber = Number(editForm.price);
    const stockNumber = Number(editForm.stock);

    if (!trimmedName || !trimmedDescription) {
      setError("Nama dan deskripsi produk wajib diisi.");
      return;
    }

    if (!Number.isFinite(priceNumber) || priceNumber < 0) {
      setError("Harga produk tidak valid.");
      return;
    }

    if (!Number.isInteger(stockNumber) || stockNumber < 0) {
      setError("Stok harus berupa bilangan bulat minimal 0.");
      return;
    }

    setError(null);
    setSaving(true);

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          description: trimmedDescription,
          price: priceNumber,
          stock: stockNumber,
          categoryIds: editForm.categoryIds,
          status: editForm.status,
          imageUrl: editForm.imageUrl.trim() || null,
        }),
      });

      const result = await res.json().catch(() => null);

      if (!res.ok) {
        setError(
          result?.error || `Gagal mengedit produk (${res.status}).`
        );
        return;
      }

      setEditingId(null);
      setEditForm(emptyEditForm);
      await load();
    } catch {
      setError("Tidak dapat menghubungi server.");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(id: string) {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus produk ini?"
    );

    if (!confirmed) return;

    setError(null);

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const result = await res.json().catch(() => null);
        setError(result?.error || "Gagal menghapus produk.");
        return;
      }

      await load();
    } catch {
      setError("Tidak dapat menghubungi server.");
    }
  }

  function toggleCategory(id: string) {
    setCategoryIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm(emptyEditForm);
    setError(null);
  }

  return (
    <section className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900">
          Produk
        </h2>
        <p className="text-xs text-slate-500">
          {items.length} produk terdaftar
        </p>
      </div>

      <form onSubmit={onCreate} className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Toko
          </label>
          <select
            value={storeId}
            onChange={(e) => setStoreId(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0b4f3a]"
          >
            <option value="">Pilih toko</option>
            {stores.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name}
              </option>
            ))}
          </select>
          {stores.length === 0 && (
            <p className="mt-1 text-xs text-amber-700">
              Toko utama belum tersedia.
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Nama Produk
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Makaroni"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0b4f3a]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Deskripsi Produk
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Jelaskan produk yang akan dijual..."
            required
            rows={3}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0b4f3a]"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Harga (Rp)
            </label>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="100000"
              type="number"
              min="0"
              step="any"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0b4f3a]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Stok
            </label>
            <input
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              type="number"
              min="0"
              step="1"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0b4f3a]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            URL Foto Produk
          </label>
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://contoh.com/foto-produk.jpg"
            type="url"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0b4f3a]"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-slate-700">
            Kategori Produk
          </label>

          {categories.length === 0 ? (
            <p className="text-xs text-slate-500">
              Belum ada kategori. Kamu bisa menambahkannya melalui menu Kategori.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-700"
                >
                  <input
                    type="checkbox"
                    checked={categoryIds.includes(category.id)}
                    onChange={() => toggleCategory(category.id)}
                    className="accent-[#0b4f3a]"
                  />
                  {category.name}
                </label>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Status Produk
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0b4f3a]"
          >
            <option value="ACTIVE">Aktif</option>
            <option value="DRAFT">Draft</option>
            <option value="INACTIVE">Tidak Aktif</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={saving || loading || stores.length === 0}
          className="w-full rounded-xl bg-[#0b4f3a] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#093f2e] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {saving ? "Menyimpan..." : "Tambah Produk"}
        </button>
      </form>

      {error && (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {error}
        </p>
      )}

      <div className="mt-5">
        {loading ? (
          <p className="text-sm text-slate-400">Memuat produk...</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-slate-400">Belum ada produk.</p>
        ) : (
          <ul className="divide-y divide-slate-100 text-sm">
            {items.map((item) => {
              const isEditing = editingId === item.id;

              return (
                <li
                  key={item.id}
                  className="py-4"
                >
                  {isEditing ? (
                    <div className="space-y-3 rounded-xl border border-emerald-900/10 bg-emerald-50/30 p-4">
                      <h3 className="font-semibold text-slate-800">
                        Edit Produk
                      </h3>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Nama Produk
                        </label>
                        <input
                          value={editForm.name}
                          onChange={(e) =>
                            updateEditField("name", e.target.value)
                          }
                          required
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Deskripsi Produk
                        </label>
                        <textarea
                          value={editForm.description}
                          onChange={(e) =>
                            updateEditField("description", e.target.value)
                          }
                          required
                          rows={3}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-medium text-slate-700">
                            Harga (Rp)
                          </label>
                          <input
                            value={editForm.price}
                            onChange={(e) =>
                              updateEditField("price", e.target.value)
                            }
                            type="number"
                            min="0"
                            step="any"
                            required
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-medium text-slate-700">
                            Jumlah Stok
                          </label>
                          <input
                            value={editForm.stock}
                            onChange={(e) =>
                              updateEditField("stock", e.target.value)
                            }
                            type="number"
                            min="0"
                            step="1"
                            required
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          URL Foto Produk
                        </label>
                        <input
                          value={editForm.imageUrl}
                          onChange={(e) =>
                            updateEditField("imageUrl", e.target.value)
                          }
                          placeholder="https://contoh.com/foto.jpg"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-xs font-medium text-slate-700">
                          Kategori Produk
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {categories.map((category) => (
                            <label
                              key={category.id}
                              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
                            >
                              <input
                                type="checkbox"
                                checked={editForm.categoryIds.includes(
                                  category.id
                                )}
                                onChange={() =>
                                  toggleEditCategory(category.id)
                                }
                                className="accent-[#0b4f3a]"
                              />
                              {category.name}
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Status Produk
                        </label>
                        <select
                          value={editForm.status}
                          onChange={(e) =>
                            updateEditField("status", e.target.value)
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        >
                          <option value="ACTIVE">Aktif</option>
                          <option value="DRAFT">Draft</option>
                          <option value="INACTIVE">Tidak Aktif</option>
                        </select>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => onSaveEdit(item.id)}
                          className="rounded-lg bg-[#0b4f3a] px-4 py-2 text-xs font-medium text-white hover:bg-[#093f2e] disabled:opacity-50"
                        >
                          {saving ? "Menyimpan..." : "Simpan Perubahan"}
                        </button>

                        <button
                          type="button"
                          disabled={saving}
                          onClick={cancelEdit}
                          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
                        >
                          Batal
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-medium text-slate-800">
                            {item.name}
                          </span>

                          {typeof item.price === "number" && (
                            <span className="text-xs font-medium text-emerald-800">
                              Rp{item.price.toLocaleString("id-ID")}
                            </span>
                          )}
                        </div>

                        {item.description && (
                          <p className="mt-1 text-xs text-slate-500">
                            {item.description}
                          </p>
                        )}

                        <p className="mt-1 text-xs text-slate-400">
                          Stok: {item.stock ?? 0}
                          {item.categories?.length
                            ? ` • ${item.categories.map((c) => c.name).join(", ")}`
                            : ""}
                          {` • Status: ${item.status ?? "ACTIVE"}`}
                        </p>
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
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
