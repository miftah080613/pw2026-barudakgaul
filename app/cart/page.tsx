import type { Metadata } from 'next';
import Link from 'next/link';
import { requireUser } from '@/lib/api';
import { getCart } from '@/lib/cart';
import CartClient from '@/components/CartClient';

export const metadata: Metadata = {
  title: 'Keranjang Belanja',
  description: 'Produk UMKM yang siap kamu beli di BarudakGaul.',
};

export default async function KeranjangPage() {
  const { user } = await requireUser();
  const cart = await getCart(user.id);

  return (
    <main className="min-h-screen bg-[#faf7ef] px-5 py-7 text-[#252522] md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/katalog" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#07533e] transition hover:text-[#c07850]">
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          Kembali ke katalog
        </Link>

        <header className="relative mb-8 mt-8 overflow-hidden rounded-[28px] bg-[#07533e] px-6 py-8 text-white sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-44 w-44 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-[#c07850]/20 blur-2xl" />

          <div className="relative z-10 max-w-xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#e8b99a]">PALUGADA · LOCAL MARKETPLACE</p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">Keranjang Belanja</h1>
            <p className="mt-3 max-w-md text-sm leading-7 text-white/75">Setiap pilihan punya cerita. Siapkan produk UMKM favoritmu untuk melanjutkan perjalanan belanja.</p>
          </div>

          <div className="relative z-10 mt-7 flex items-center gap-2 text-xs font-medium text-white/65">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8b99a]" />
            Belanja produk lokal, dukung usaha lokal.
          </div>
        </header>

        <CartClient items={cart.items} subtotal={cart.subtotal} />
      </div>
    </main>
  );
}
