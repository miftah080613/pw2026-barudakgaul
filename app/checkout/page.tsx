import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/api';
import { getCart } from '@/lib/cart';
import { getWilayah } from '@/lib/wilayah';
import { rupiah } from '@/lib/format';
import { SHIPPING_COST } from '@/lib/shipping';
import CheckoutForm from '@/components/CheckoutForm';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Lengkapi informasi pengiriman dan buat pesanan.',
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

function CheckoutIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

function OrderProgress() {
  return (
    <section className="my-6 w-full rounded-2xl border border-[#e9dfcf] bg-white px-3 py-4 shadow-sm sm:my-7 sm:px-6 sm:py-5">
      <h2 className="mb-4 text-center text-sm font-bold text-[#07533e] sm:mb-5 sm:text-left">Proses Pemesanan</h2>

      <div className="relative grid grid-cols-3 items-start">
        {/* Garis penghubung */}
        <div className="absolute left-[16.666%] right-[16.666%] top-4 h-[2px] rounded-full bg-[#eee9df]" />

        {/* Garis hijau: tahap pertama sudah selesai */}
        <div className="absolute left-[16.666%] top-4 h-[2px] w-[33.333%] rounded-full bg-[#07865d]" />

        {/* Tahap 1 */}
        <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07865d] text-white ring-4 ring-white sm:h-9 sm:w-9">
            <CheckIcon />
          </div>

          <span className="text-[10px] font-semibold leading-tight text-[#07865d] sm:text-xs">1. Keranjang</span>
        </div>

        {/* Tahap 2 */}
        <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 animate-[stepPop_0.45s_ease-out] items-center justify-center rounded-full bg-[#07865d] text-white shadow-[0_3px_10px_rgba(7,134,93,0.18)] ring-4 ring-white sm:h-9 sm:w-9">
            <CheckoutIcon />
          </div>

          <span className="text-[10px] font-bold leading-tight text-[#07533e] sm:text-xs">2. Checkout</span>
        </div>

        {/* Tahap 3 */}
        <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f0e6] text-[#99958b] ring-4 ring-white sm:h-9 sm:w-9">
            <CheckIcon />
          </div>

          <span className="text-[10px] font-medium leading-tight text-[#99958b] sm:text-xs">3. Selesai</span>
        </div>
      </div>
    </section>
  );
}

export default async function CheckoutPage() {
  const { user } = await requireUser();
  const cart = await getCart(user.id);

  if (cart.items.length === 0) {
    redirect('/cart');
  }

  const provinces = await getWilayah('provinces');
  const total = cart.subtotal + SHIPPING_COST;

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#faf7ef] px-4 py-6 text-[#252522] sm:px-6 sm:py-8 md:px-8 md:py-10">
      <div className="mx-auto w-full max-w-6xl">
        <Link href="/cart" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#07533e] transition hover:text-[#c07850]">
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          Kembali ke keranjang
        </Link>

        {/* Header checkout */}
        <header className="relative mt-6 overflow-hidden rounded-[24px] bg-[#07533e] px-5 py-7 text-white sm:mt-7 sm:rounded-[28px] sm:px-9 sm:py-9">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e8b99a] sm:tracking-[0.25em]">PALUGADA · LOCAL MARKETPLACE</p>

            <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Checkout</h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-white/75 sm:leading-7">Satu langkah lagi menuju produk pilihanmu. Lengkapi informasi pengiriman agar pesanan dapat diproses.</p>
          </div>
        </header>

        <OrderProgress />

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          {/* Informasi pengiriman */}
          <section className="min-w-0">
            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Delivery information</p>

              <h2 className="mt-1 font-serif text-2xl font-bold text-[#07533e]">Informasi Pengiriman</h2>

              <p className="mt-2 text-sm text-[#8b806f]">Pastikan data penerima dan alamat sudah benar.</p>
            </div>

            <CheckoutForm provinces={provinces} subtotal={cart.subtotal} />
          </section>

          {/* Ringkasan pesanan */}
          <aside className="h-fit min-w-0 overflow-hidden rounded-[24px] border border-[#e9dfcf] bg-white shadow-[0_12px_35px_rgba(50,40,20,0.05)] lg:sticky lg:top-8">
            <div className="bg-[#07533e] px-5 py-5 text-white sm:px-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Order summary</p>

              <h2 className="mt-1 font-serif text-2xl font-bold">Ringkasan Pesanan</h2>

              <p className="mt-1 text-xs text-white/70">Periksa kembali produk pilihanmu.</p>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex min-w-0 items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f3ecdf]">
                      {item.imageUrl ? <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" /> : <span className="text-xs font-bold text-[#07533e]">UMKM</span>}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-xs font-semibold leading-5 text-[#07533e]">{item.name}</p>

                      <p className="mt-1 text-[11px] text-[#8b806f]">{item.quantity} barang</p>
                    </div>

                    <p className="shrink-0 text-xs font-semibold text-[#62584b]">{rupiah(item.subtotal)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-[#e9dfcf]" />

              <div className="space-y-3">
                <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                  <span>Subtotal produk</span>
                  <span className="font-semibold">{rupiah(cart.subtotal)}</span>
                </div>

                <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                  <span>Ongkos kirim</span>
                  <span className="font-semibold">{rupiah(SHIPPING_COST)}</span>
                </div>
              </div>

              <div className="border-t border-dashed border-[#e9dfcf]" />

              <div>
                <p className="text-xs text-[#8b806f]">Total pembayaran</p>

                <p className="mt-2 break-words font-serif text-3xl font-bold text-[#c07850]">{rupiah(total)}</p>
              </div>

              <div className="rounded-xl bg-[#f3ecdf] p-4">
                <p className="text-xs font-bold text-[#07533e]">Perhatian</p>

                <p className="mt-1 text-[11px] leading-5 text-[#8b806f]">Pastikan alamat dan nomor HP aktif agar proses pengiriman berjalan lancar.</p>
              </div>

              <Link href="/cart" className="block text-center text-xs font-semibold text-[#07533e] transition hover:text-[#c07850]">
                ← Ubah keranjang
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
