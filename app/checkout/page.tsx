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
  description: 'Isi alamat pengiriman dan buat pesanan.',
};

export default async function CheckoutPage() {
  const { user } = await requireUser();
  const cart = await getCart(user.id);

  if (cart.items.length === 0) redirect('/cart');

  const provinces = await getWilayah('provinces');
  const total = cart.subtotal + SHIPPING_COST;

  return (
    <main className="min-h-screen bg-[#faf7ef] px-5 py-8 text-[#252522] md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/cart" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#07533e] transition hover:text-[#c07850]">
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          Kembali ke keranjang
        </Link>

        <header className="relative mt-7 overflow-hidden rounded-[28px] bg-[#07533e] px-6 py-8 text-white sm:px-9 sm:py-9">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#e8b99a]">PALUGADA · LOCAL MARKETPLACE</p>
            <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Checkout</h1>
            <p className="mt-3 max-w-lg text-sm leading-7 text-white/75">Satu langkah lagi menuju produk pilihanmu. Lengkapi informasi pengiriman agar pesanan dapat diproses.</p>
          </div>
        </header>

        <div className="my-7 flex items-center justify-center gap-3 rounded-2xl border border-[#e9dfcf] bg-white px-4 py-4 sm:justify-start sm:px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0e9dc] text-xs font-bold text-[#8b806f]">1</div>
          <span className="text-xs font-medium text-[#8b806f]">Keranjang</span>

          <div className="h-px w-8 bg-[#d8cdbb] sm:w-16" />

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#07533e] text-xs font-bold text-white">2</div>
          <span className="text-xs font-bold text-[#07533e]">Pengiriman</span>

          <div className="h-px w-8 bg-[#d8cdbb] sm:w-16" />

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0e9dc] text-xs font-bold text-[#8b806f]">3</div>
          <span className="text-xs font-medium text-[#8b806f]">Selesai</span>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="min-w-0">
            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Delivery information</p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#07533e]">Informasi Pengiriman</h2>
              <p className="mt-2 text-sm text-[#8b806f]">Pastikan data penerima dan alamat sudah benar.</p>
            </div>

            <CheckoutForm provinces={provinces} subtotal={cart.subtotal} />
          </section>

          <aside className="h-fit overflow-hidden rounded-[24px] border border-[#e9dfcf] bg-white shadow-[0_12px_35px_rgba(50,40,20,0.05)] lg:sticky lg:top-8">
            <div className="bg-[#07533e] px-6 py-5 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Order summary</p>
              <h2 className="mt-1 font-serif text-2xl font-bold">Ringkasan Pesanan</h2>
              <p className="mt-1 text-xs text-white/70">Periksa kembali produk pilihanmu.</p>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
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
                <div className="flex justify-between text-sm text-[#62584b]">
                  <span>Subtotal produk</span>
                  <span className="font-semibold">{rupiah(cart.subtotal)}</span>
                </div>

                <div className="flex justify-between text-sm text-[#62584b]">
                  <span>Ongkos kirim</span>
                  <span className="font-semibold">{rupiah(SHIPPING_COST)}</span>
                </div>
              </div>

              <div className="border-t border-dashed border-[#e9dfcf]" />

              <div>
                <p className="text-xs text-[#8b806f]">Total pembayaran</p>
                <p className="mt-2 font-serif text-3xl font-bold text-[#c07850]">{rupiah(total)}</p>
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
