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

export default function KatalogClient({ products, initialCategory = 'Semua' }: { products: Product[]; initialCategory?: string }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const categories = useMemo(() => ['Semua', ...Array.from(new Set(products.flatMap((product) => product.categories)))], [products]);

  useEffect(() => {
    const matched = categories.find((category) => category.toLowerCase() === initialCategory.toLowerCase());

    setSelectedCategory(matched ?? 'Semua');
  }, [initialCategory, categories]);

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(keyword) || product.description.toLowerCase().includes(keyword) || product.storeName.toLowerCase().includes(keyword);

      const matchesCategory = selectedCategory === 'Semua' || product.categories.includes(selectedCategory);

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
    <main className="min-h-screen bg-[#fffaf1] px-5 py-12 text-[#252522] md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header katalog */}
        <section className="mb-10 md:mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c83b0a]">Pilihan Produk Lokal</span>

          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight text-[#07533e] md:text-5xl">Temukan Produk Favoritmu.</h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#62584b] md:text-base md:leading-8">Jelajahi berbagai produk pilihan dari pelaku UMKM lokal. Temukan produk menarik dan dukung usaha di sekitar kita.</p>
        </section>

        {/* Panel pencarian dan kategori */}
        <section className="mb-10 rounded-2xl border border-[#e9dfcf] bg-white p-5 shadow-sm md:p-6">
          <label htmlFor="search" className="mb-3 block text-sm font-semibold text-[#07533e]">
            Cari produk yang kamu inginkan
          </label>

          <div className="relative">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8b806f]"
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
              placeholder="Cari nama produk, deskripsi, atau toko..."
              className="w-full rounded-xl border border-[#e5ddcf] bg-[#fffaf1] py-3.5 pl-12 pr-12 text-sm text-[#252522] outline-none transition placeholder:text-[#a49a8b] focus:border-[#07533e] focus:ring-4 focus:ring-[#07533e]/10"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Hapus kata pencarian"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#8b806f] transition hover:bg-[#e9dfcf] hover:text-[#07533e]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <div className="mt-6">
            <p className="mb-3 text-sm font-semibold text-[#07533e]">Jelajahi kategori</p>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm ${
                    selectedCategory === category ? 'bg-[#07533e] text-white shadow-sm' : 'border border-[#e5ddcf] bg-white text-[#62584b] hover:border-[#07533e] hover:text-[#07533e]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Informasi hasil pencarian */}
        <section className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#07533e]">{selectedCategory === 'Semua' ? 'Produk UMKM' : `Produk ${selectedCategory}`}</h2>

            <p className="mt-1 text-sm text-[#8b806f]">Temukan produk pilihan dari toko lokal.</p>
          </div>

          <span className="rounded-full bg-[#07533e]/10 px-4 py-2 text-xs font-semibold text-[#07533e]">{filteredProducts.length} produk ditemukan</span>
        </section>

        {/* Daftar produk */}
        {filteredProducts.length > 0 ? (
          <div key={selectedCategory + search} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group overflow-hidden rounded-2xl border border-[#e9dfcf] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#07533e]/30 hover:shadow-lg">
                <Link href={`/produk/${product.slug}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07533e]">
                  {/* Gambar produk */}
                  <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[#f3ecdf]">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="flex flex-col items-center text-[#a49a8b]">
                        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="4" width="18" height="16" rx="2" />
                          <circle cx="8.5" cy="9" r="1.5" />
                          <path d="m21 15-5-5L5 20" />
                        </svg>
                        <span className="mt-2 text-xs">Foto belum tersedia</span>
                      </div>
                    )}

                    <span className="absolute left-3 top-3 max-w-[80%] truncate rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#07533e] shadow-sm">{product.categories[0] ?? 'Produk'}</span>

                    {product.stock === 0 && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                        <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-red-700">Stok Habis</span>
                      </span>
                    )}
                  </div>

                  {/* Informasi produk */}
                  <div className="p-5">
                    <p className="truncate text-xs font-medium text-[#8b806f]">{product.storeName}</p>

                    <h3 className="mt-2 line-clamp-2 min-h-12 font-semibold leading-6 text-[#252522] transition-colors group-hover:text-[#07533e]">{product.name}</h3>

                    <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-[#8b806f]">{product.description}</p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#f0e9dd] pt-4">
                      <span className="font-bold text-[#c83b0a]">{formatPrice(product.price)}</span>

                      <span className={`text-xs ${product.stock === 0 ? 'font-semibold text-red-600' : 'text-[#8b806f]'}`}>{product.stock === 0 ? 'Stok habis' : `Stok: ${product.stock}`}</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          /* Tampilan ketika produk tidak ditemukan */
          <div className="rounded-2xl border border-dashed border-[#cfc2af] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e]">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
                <path d="M8.5 11h5" />
              </svg>
            </div>

            <h3 className="mt-4 font-serif text-xl font-bold text-[#07533e]">Produk tidak ditemukan</h3>

            <p className="mt-2 text-sm text-[#8b806f]">Coba kata kunci atau kategori lainnya.</p>

            <button type="button" onClick={resetFilter} className="mt-5 rounded-full bg-[#07533e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#063f30]">
              Reset Pencarian
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
