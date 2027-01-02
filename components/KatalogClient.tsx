
'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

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
  initialCategory = 'Semua',
}: {
  products: Product[];
  initialCategory?: string;
}) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const categories = useMemo(
    () => ['Semua', ...Array.from(new Set(products.flatMap((product) => product.categories)))],
    [products]
  );

  useEffect(() => {
    const matched = categories.find(
      (category) => category.toLowerCase() === initialCategory.toLowerCase()
    );

    setSelectedCategory(matched ?? 'Semua');
  }, [initialCategory, categories]);

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword) ||
        product.storeName.toLowerCase().includes(keyword);

      const matchesCategory =
        selectedCategory === 'Semua' ||
        product.categories.includes(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  const formatPrice = (price: string) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(Number(price));

  const resetFilter = () => {
    setSearch('');
    setSelectedCategory('Semua');
  };

  return (
    <main className="min-h-screen bg-[#f8f7ef] text-[#263b2e]">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 md:px-8 md:pt-16">

        {/* Header katalog */}
        <section className="relative mb-12 overflow-hidden rounded-[2rem] bg-[#e9eee3] px-7 py-12 md:px-14 md:py-16">
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-[#d5dfcd] opacity-70" />
          <div className="absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-[#dce5d5] opacity-70" />

          <div className="relative z-10 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8a6844]">
              Jelajahi Produk Lokal
            </span>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-[#174b37] md:text-6xl">
              Temukan Cerita
              <br />
              di Setiap Produk.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#647263] md:text-base md:leading-8">
              Setiap produk punya cerita dan keunikan tersendiri. Temukan
              pilihan terbaik dari pelaku UMKM lokal dan dukung usaha
              masyarakat Indonesia.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#a17b51]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#8a6844]">
                PALUGADA — Pasar Lokal, Segala Ada
              </span>
            </div>
          </div>
        </section>

        {/* Pencarian dan filter */}
        <section className="mb-12 rounded-3xl border border-[#e6e5d9] bg-white p-5 shadow-sm md:p-7">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="w-full md:max-w-xl">
              <label
                htmlFor="search"
                className="mb-3 block text-sm font-semibold text-[#174b37]"
              >
                Apa yang sedang kamu cari?
              </label>

              <div className="relative">
                <svg
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8b9987]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>

                <input
                  id="search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Cari produk, deskripsi, atau nama toko..."
                  className="w-full rounded-xl border border-[#e2e6dc] bg-[#fafbf8] py-4 pl-12 pr-12 text-sm text-[#263b2e] outline-none transition placeholder:text-[#a0a99b] focus:border-[#477b5c] focus:ring-4 focus:ring-[#477b5c]/10"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#7b8978] hover:bg-[#e9eee3]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="m18 6-12 12M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <div className="text-sm text-[#7b8978]">
              <span className="font-semibold text-[#174b37]">
                {products.length}
              </span>{' '}
              produk tersedia
            </div>
          </div>

          <div className="mt-7 border-t border-[#edf0e9] pt-6">
            <p className="mb-4 text-sm font-semibold text-[#174b37]">
              Jelajahi berdasarkan kategori
            </p>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                    selectedCategory === category
                      ? 'bg-[#174b37] text-white shadow-sm'
                      : 'border border-[#e2e6dc] bg-white text-[#647263] hover:border-[#477b5c] hover:text-[#174b37]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Hasil katalog */}
        <section className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7951]">
              Koleksi PALUGADA
            </span>

            <h2 className="mt-2 font-serif text-3xl font-bold text-[#174b37] md:text-4xl">
              {selectedCategory === 'Semua'
                ? 'Produk Pilihan'
                : `Produk ${selectedCategory}`}
            </h2>

            <p className="mt-2 text-sm text-[#7b8978]">
              Temukan produk menarik dari toko lokal.
            </p>
          </div>

          <span className="rounded-full bg-[#e9eee3] px-4 py-2 text-xs font-semibold text-[#174b37]">
            {filteredProducts.length} produk ditemukan
          </span>
        </section>

        {/* Daftar produk */}
        {filteredProducts.length > 0 ? (
          <div
            key={selectedCategory + search}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-[#e6e5d9] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#aabca4] hover:shadow-xl"
              >
                <Link
                  href={`/produk/${product.slug}`}
                  className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174b37]"
                >
                  {/* Gambar produk */}
                  <div className="relative flex h-60 items-center justify-center overflow-hidden bg-[#edf0e8]">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-[#9aa895]">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-12 w-12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="3" y="4" width="18" height="16" rx="2" />
                          <circle cx="8.5" cy="9" r="1.5" />
                          <path d="m21 15-5-5L5 20" />
                        </svg>
                        <span className="mt-2 text-xs">
                          Foto belum tersedia
                        </span>
                      </div>
                    )}

                    <span className="absolute left-3 top-3 max-w-[80%] truncate rounded-full bg-[#f8f7ef]/95 px-3 py-1.5 text-xs font-semibold text-[#174b37] shadow-sm">
                      {product.categories[0] ?? 'Produk Lokal'}
                    </span>

                    {product.stock === 0 && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                        <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-red-700">
                          Stok Habis
                        </span>
                      </span>
                    )}
                  </div>

                  {/* Informasi produk */}
                  <div className="p-5">
                    <p className="truncate text-xs font-medium uppercase tracking-wide text-[#9a7951]">
                      {product.storeName}
                    </p>

                    <h3 className="mt-2 line-clamp-2 min-h-12 font-serif text-lg font-bold leading-6 text-[#263b2e] transition-colors group-hover:text-[#477b5c]">
                      {product.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-[#899286]">
                      {product.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#edf0e9] pt-4">
                      <span className="font-bold text-[#174b37]">
                        {formatPrice(product.price)}
                      </span>

                      <span
                        className={`text-xs ${
                          product.stock === 0
                            ? 'font-semibold text-red-600'
                            : 'text-[#899286]'
                        }`}
                      >
                        {product.stock === 0
                          ? 'Stok habis'
                          : `Stok: ${product.stock}`}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#edf0e9] pt-4 text-xs font-semibold text-[#477b5c]">
                      <span>Lihat detail produk</span>
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          /* Produk tidak ditemukan */
          <div className="rounded-3xl border border-dashed border-[#cbd5c5] bg-white px-5 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e9eee3] text-[#174b37]">
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
                <path d="M8.5 11h5" />
              </svg>
            </div>

            <h3 className="mt-5 font-serif text-2xl font-bold text-[#174b37]">
              Produk belum ditemukan
            </h3>

            <p className="mt-3 text-sm text-[#899286]">
              Coba gunakan kata kunci atau kategori lainnya.
            </p>

            <button
              type="button"
              onClick={resetFilter}
              className="mt-6 rounded-full bg-[#174b37] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#103b2b]"
            >
              Reset Pencarian
            </button>
          </div>
        )}

        {/* Penutup katalog */}
        <section className="mt-16 rounded-3xl bg-[#174b37] px-7 py-10 text-center text-white md:px-12 md:py-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c7d5b9]">
            Dukung Produk Lokal
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-bold leading-tight md:text-4xl">
            Setiap Belanja Lokal, Ada Cerita yang Kita Dukung.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#d3dfd0]">
            Mari bersama mendukung pelaku UMKM dan mengembangkan potensi
            produk lokal melalui PALUGADA.
          </p>
        </section>
      </div>
    </main>
  );
}
