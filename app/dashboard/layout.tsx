import { Suspense } from "react";
import Link from "next/link";
import DashboardNav from "@/components/DashboardNav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#faf6ee] md:flex">
      <aside className="bg-emerald-900 p-4 text-[#faf6ee] md:w-56 md:shrink-0">
        <p className="mb-4 font-serif text-xl font-bold">BarudakGaul.</p>
        <Suspense fallback={null}>
          <DashboardNav />
        </Suspense>
        <Link href="/akun" className="mt-4 block px-3 text-sm underline">
          Akun saya
        </Link>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}