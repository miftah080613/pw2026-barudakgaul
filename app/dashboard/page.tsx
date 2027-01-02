
import { Suspense } from "react";
import DashboardClient from "./DashboardClient";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "Dashboard | PALUGADA",
  description:
    "Kelola toko, kategori, produk, dan ulasan marketplace PALUGADA.",
};

export default async function DashboardPage() {
  await requireAdmin();

  return (
    <main className="min-h-screen bg-[#faf7ef] px-4 py-6 text-[#252522] sm:px-6 lg:px-9 lg:py-9">
      <div className="mx-auto max-w-[1450px]">
        <Suspense
          fallback={
            <div className="rounded-[24px] border border-[#e9dfcf] bg-white p-8 text-sm text-[#8b806f] shadow-sm">
              Menyiapkan dashboard...
            </div>
          }
        >
          <DashboardClient />
        </Suspense>
      </div>
    </main>
  );
}
