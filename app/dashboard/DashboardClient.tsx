'use client';

import { useState } from 'react';
import { ProductsManager } from '@/components/ProductsManager';
import { ReviewsManager } from '@/components/ReviewsManager';
import { CategoriesManager } from './CategoriesManager';
import { StoresManager } from './StoresManager';

type TabKey = 'all' | 'stores' | 'categories' | 'products' | 'reviews';

const TABS: ReadonlyArray<{
  key: TabKey;
  label: string;
  description: string;
}> = [
  { key: 'all', label: 'Semua', description: 'Seluruh pengelolaan' },
  { key: 'stores', label: 'Toko', description: 'Kelola lapak UMKM' },
  { key: 'categories', label: 'Kategori', description: 'Atur kategori produk' },
  { key: 'products', label: 'Produk', description: 'Kelola katalog produk' },
  { key: 'reviews', label: 'Ulasan', description: 'Pantau ulasan pembeli' },
];

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  const activeDescription = TABS.find((tab) => tab.key === activeTab)?.description ?? 'Seluruh pengelolaan';

  return (
    <section className="space-y-7">
      {/* Header */}
      <header className="relative overflow-hidden rounded-[28px] bg-[#07533e] px-6 py-8 text-white shadow-sm sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-4 -top-14 h-48 w-48 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-48 h-48 w-48 rounded-full bg-[#c07850]/20 blur-3xl" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#e8b99a]">PALUGADA · ADMIN CONTROL CENTER</p>

              <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Dashboard Admin</h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">Kelola ekosistem marketplace, mulai dari toko UMKM, kategori, katalog produk, hingga ulasan pelanggan.</p>
            </div>

            <div className="hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
              <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#e8b99a]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/15 pt-5 text-xs text-white/65">
            <span className="h-2 w-2 rounded-full bg-[#dba17c]" />
            Area pengelolaan administrator
            <span className="text-white/30">/</span>
            <span className="text-white/85">{activeDescription}</span>
          </div>
        </div>
      </header>

      {/* Navigation tabs */}
      <section className="rounded-[22px] border border-[#e9dfcf] bg-white p-4 shadow-[0_5px_20px_rgba(50,40,20,0.025)] sm:p-5">
        <div className="mb-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Workspace navigation</p>
          <h2 className="mt-1 font-serif text-xl font-bold text-[#07533e]">Area Pengelolaan</h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tab Dashboard">
          {TABS.map(({ key, label }) => {
            const active = activeTab === key;

            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(key)}
                className={`rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 ${
                  active ? 'bg-[#07533e] text-white shadow-sm' : 'border border-[#e9dfcf] bg-[#fffdf9] text-[#746b5e] hover:border-[#07533e]/30 hover:bg-[#f5f0e6] hover:text-[#07533e]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Management content */}
      <div className="grid grid-cols-1 gap-6">
        {(activeTab === 'all' || activeTab === 'stores') && <StoresManager />}

        {(activeTab === 'all' || activeTab === 'categories') && <CategoriesManager />}

        {(activeTab === 'all' || activeTab === 'products') && <ProductsManager />}

        {(activeTab === 'all' || activeTab === 'reviews') && <ReviewsManager />}
      </div>
    </section>
  );
}
