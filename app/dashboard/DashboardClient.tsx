"use client";

import { useState } from "react";
import { ProductsManager } from "@/components/ProductsManager";
import { ReviewsManager } from "@/components/ReviewsManager";
import { CategoriesManager } from "./CategoriesManager";
import { StoresManager } from "./StoresManager";

type TabKey = "all" | "stores" | "categories" | "products" | "reviews";

const TABS: ReadonlyArray<readonly [TabKey, string]> = [
  ["all", "Semua"],
  ["stores", "Toko"],
  ["categories", "Kategori"],
  ["products", "Produk"],
  ["reviews", "Ulasan"],
];

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full bg-emerald-900/10 px-2.5 py-0.5 text-xs font-medium text-emerald-900">
            Catalog Admin
          </span>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            Kelola toko, kategori, produk, dan ulasan lapak.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1"
          role="tablist"
          aria-label="Tab Dashboard"
        >
          {TABS.map(([key, label]) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(key)}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#0b4f3a] text-white shadow-sm"
                    : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {(activeTab === "all" || activeTab === "stores") && <StoresManager />}
        {(activeTab === "all" || activeTab === "categories") && <CategoriesManager />}
        {(activeTab === "all" || activeTab === "products") && <ProductsManager />}
        {(activeTab === "all" || activeTab === "reviews") && <ReviewsManager />}
      </div>
    </section>
  );
}