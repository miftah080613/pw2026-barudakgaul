import { Suspense } from 'react';
import Link from 'next/link';
import DashboardNav from '@/components/DashboardNav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#faf7ef] text-[#252522] md:flex">
      <aside className="relative z-20 flex w-full flex-col bg-[#07533e] px-4 py-5 text-[#fffaf1] md:min-h-screen md:w-[250px] md:shrink-0 md:px-5 md:py-7">
        <Link href="/dashboard" className="mb-6 block">
          <p className="font-serif text-2xl font-bold tracking-tight">
            PALUGADA<span className="text-[#d99a72]">.</span>
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">Admin workspace</p>
        </Link>

        <div className="mb-3 border-t border-white/10 pt-5">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">Menu utama</p>
        </div>

        <Suspense fallback={<div className="rounded-xl bg-white/10 px-3 py-3 text-sm text-white/60">Memuat navigasi...</div>}>
          <DashboardNav />
        </Suspense>

        <div className="mt-6 border-t border-white/10 pt-5">
          <Link href="/akun" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/75 transition hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            Akun saya
          </Link>
        </div>

        <div className="mt-8 hidden rounded-2xl border border-white/10 bg-white/5 p-4 md:block">
          <p className="text-xs font-semibold text-white/85">PALUGADA Marketplace</p>
          <p className="mt-1 text-[11px] leading-5 text-white/50">Pusat pengelolaan toko dan produk UMKM lokal.</p>
        </div>
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
