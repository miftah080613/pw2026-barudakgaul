import type { Metadata } from 'next';
import { requireAdmin } from '@/lib/session';
import OrderList, { type OrderSearch } from '@/components/OrderList';

export const metadata: Metadata = {
  title: 'Kelola Pesanan | PALUGADA',
  description: 'Admin mengelola dan memantau pesanan marketplace PALUGADA.',
};

export default async function KelolaPesananPage({ searchParams }: { searchParams: Promise<OrderSearch> }) {
  await requireAdmin();

  return (
    <main className="min-h-screen bg-[#faf7ef] px-4 py-6 text-[#252522] sm:px-6 lg:px-9 lg:py-9">
      <div className="mx-auto max-w-[1450px]">
        <header className="relative mb-8 overflow-hidden rounded-[28px] bg-[#07533e] px-6 py-8 text-white shadow-sm sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-4 -top-14 h-48 w-48 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-48 h-48 w-48 rounded-full bg-[#c07850]/20 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#e8b99a]">PALUGADA · ORDER MANAGEMENT</p>

              <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Kelola Pesanan</h1>

              <p className="mt-3 text-sm leading-7 text-white/70">Pantau transaksi pelanggan, periksa informasi pesanan, dan perbarui status pesanan selama proses pemenuhan.</p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
              <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#e8b99a]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 7h18l-2 13H5L3 7Z" />
                <path d="M8 7a4 4 0 0 1 8 0" />
                <path d="M9 12h6" />
              </svg>
            </div>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap items-center gap-2 border-t border-white/15 pt-5 text-xs text-white/65">
            <span className="h-2 w-2 rounded-full bg-[#dba17c]" />
            Area administrator
            <span className="text-white/30">/</span>
            Pengelolaan transaksi
          </div>
        </header>

        <OrderList search={await searchParams} basePath="/dashboard/pesanan" />
      </div>
    </main>
  );
}
