import { Suspense } from "react";
import DashboardClient from "./DashboardClient";

export const metadata = {
  title: "Dashboard | BarudakGaul.",
  description: "Kelola toko, kategori, produk, dan ulasan.",
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#f4f7f5] text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 text-sm text-slate-500 shadow-sm">
              Memuat dashboard...
            </div>
          }
        >
          <DashboardClient />
        </Suspense>
      </div>
    </div>
  );
}