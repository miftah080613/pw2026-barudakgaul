
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  stock: number;
  imageUrl: string | null;
  storeName: string;
  categories: string[];
};

export default function KatalogClient({
  products,
}: {
  products: Product[];
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = useMemo(
    () => [
      "Semua",
      ...Array.from(
        new Set(products.flatMap((product) => product.categories))
      ),
    ],
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword);

      const matchesCategory =
        selectedCategory === "Semua" ||
        product.categories.includes(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  const formatPrice = (price: string) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(price));

  return (
    <main className="min-h-screen bg-[#fffaf1] px-5 py-12 text-[#252522] md:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c83b0a]">
            Jelajahi Produk Lokal
          </span>

          <h1 className="mt-3 font-serif text-4xl font-bold text-[#07533e] md:text-5xl">
            Katalog Produk
          </h1>

          <p className="mt-4 max-w-2xl leading-8 text-[#62584b]">
            Temukan berbagai produk pilihan dari pelaku UMKM lokal.
            Dukung usaha sekitar dengan berbelanja produk berkualitas.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-[#e9dfcf] bg-white p-5">
          <label htmlFor="search" className="mb-2 block text-sm font-semibold text-[#07533e]">
            Cari produk
          </label>

          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama atau deskripsi produk..."
            className="w-full rounded-xl border border-[#ddd3c5] bg-[#fffaf1] px-4 py-3 outline-none transition focus:border-[#07533e] focus:ring-2 focus:ring-[#07533e]/10"
          />

          <div className="mt-5">
            <p className="mb-3 text-sm font-semibold text-[#07533e]">
              Filter kategori
            </p>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    selectedCategory === category
                      ? "bg-[#07533e] text-white"
                      : "border border-[#ddd3c5] bg-white text-[#62584b] hover:border-[#07533e] hover:text-[#07533e]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-[#07533e]">
            Produk UMKM
          </h2>

          <span className="text-sm text-[#62584b]">
            {filteredProducts.length} produk ditemukan
          </span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-[#e9dfcf] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link href={`/produk/${product.slug}`}>
                  <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#f3ecdf]">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="text-center">
                        <span className="text-5xl">🛍️</span>
                        <p className="mt-2 text-xs text-[#8b806f]">
                          Produk UMKM
                        </p>
                      </div>
                    )}

                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#07533e]">
                      {product.categories[0] ?? "Produk"}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-xs text-[#8b806f]">
                      {product.storeName}
                    </p>

                    <h3 className="mt-2 line-clamp-2 min-h-12 font-semibold text-[#252522] transition group-hover:text-[#07533e]">
                      {product.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#8b806f]">
                      {product.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="font-bold text-[#c83b0a]">
                        {formatPrice(product.price)}
                      </span>

                      <span className="text-xs text-[#8b806f]">
                        Stok: {product.stock}
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#cfc2af] bg-white px-5 py-16 text-center">
            <span className="text-4xl">🔎</span>
            <h3 className="mt-4 font-serif text-xl font-bold text-[#07533e]">
              Produk tidak ditemukan
            </h3>
            <p className="mt-2 text-sm text-[#8b806f]">
              Coba gunakan kata kunci atau kategori lainnya.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("Semua");
              }}
              className="mt-5 rounded-full bg-[#07533e] px-6 py-3 text-sm font-semibold text-white hover:bg-[#063f30]"
            >
              Reset Pencarian
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
