import type { Metadata } from 'next';
import Link from 'next/link';
import { requireUser } from '@/lib/api';
import OrderList, { type OrderSearch } from '@/components/OrderList';

export const metadata: Metadata = {
  title: 'Riwayat Pesanan',
  description: 'Daftar pesananmu di BarudakGaul.',
};

export default async function PesananPage({ searchParams }: { searchParams: Promise<OrderSearch> }) {
  const { user } = await requireUser();

  return (
    <main className="min-h-screen bg-[#faf7ef] px-5 py-8 text-[#252522] md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl">
        {/* Tombol kembali */}
        <div className="mb-5">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-[#dedbd1] bg-white px-4 py-2.5 text-sm font-semibold text-[#07533e] transition-colors hover:border-[#07533e] hover:bg-[#f1f5f0]">
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Kembali
          </Link>
        </div>

        <header className="relative mb-8 overflow-hidden rounded-[28px] bg-[#07533e] px-6 py-9 text-white sm:px-9 sm:py-11">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-44 w-44 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-[#c07850]/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#e8b99a]">PALUGADA | LOCAL MARKETPLACE</p>

            <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Riwayat Pesanan</h1>

            <p className="mt-3 max-w-lg text-sm leading-7 text-white/75">Pantau setiap perjalanan pesananmu. Temukan kembali detail transaksi dan lihat perkembangan pesanan UMKM favoritmu.</p>
          </div>

          <div className="relative z-10 mt-7 flex items-center gap-2 text-xs font-medium text-white/65">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8b99a]" />
            Semua pesananmu tersimpan di sini.
          </div>
        </header>

        <OrderList userId={user.id} search={await searchParams} basePath="/orders" />
      </div>
    </main>
  );
}
