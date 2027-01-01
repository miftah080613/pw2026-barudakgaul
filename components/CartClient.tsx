'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import type { CartItem } from '@/lib/cart';
import { rupiah } from '@/lib/format';

export default function CartClient({ items, subtotal }: { items: CartItem[]; subtotal: number }) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const [error, setError] = useState('');

  const busy = sending || refreshing;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const invalid = items.some((item) => !item.available || item.quantity > item.stock);

  async function send(id: string, method: 'PATCH' | 'DELETE', body?: object) {
    setSending(true);
    setError('');

    try {
      const res = await fetch(`/api/cart/${id}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || 'Gagal memperbarui keranjang.');
        return;
      }

      startTransition(() => router.refresh());
    } catch {
      setError('Gagal terhubung ke server. Periksa koneksi internet.');
    } finally {
      setSending(false);
    }
  }

  const quantityButton = 'flex h-9 w-9 items-center justify-center rounded-full text-[#07533e] transition hover:bg-[#07533e]/10 disabled:cursor-not-allowed disabled:opacity-30';

  if (items.length === 0) {
    return (
      <section className="rounded-[28px] border border-[#e9dfcf] bg-white px-6 py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e]">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 3h2l2.2 11.5a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20 8H6" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
        </div>
        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Your shopping bag</p>
        <h2 className="mt-2 font-serif text-2xl font-bold text-[#07533e]">Keranjangmu masih kosong</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-[#8b806f]">Temukan produk menarik dari pelaku UMKM lokal dan mulai belanja.</p>
        <Link href="/katalog" className="mt-7 inline-flex rounded-full bg-[#07533e] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#064331]">
          Mulai Belanja →
        </Link>
      </section>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="min-w-0">
        {/* Progress belanja */}
        <div className="mb-7 flex items-center justify-between gap-2 rounded-2xl border border-[#e9dfcf] bg-white px-4 py-4 sm:px-6">
          {[
            { label: 'Keranjang', active: true },
            { label: 'Pengiriman', active: false },
            { label: 'Selesai', active: false },
          ].map((step, index) => (
            <div key={step.label} className="flex min-w-0 flex-1 items-center gap-2">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${step.active ? 'bg-[#07533e] text-white' : 'bg-[#f3ecdf] text-[#9b907e]'}`}>{index + 1}</div>
              <span className={`hidden text-xs font-semibold sm:block ${step.active ? 'text-[#07533e]' : 'text-[#a49a8b]'}`}>{step.label}</span>
              {index !== 2 && <div className="h-px min-w-2 flex-1 bg-[#e9dfcf]" />}
            </div>
          ))}
        </div>

        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Pilihan kamu</p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#07533e]">Produk di keranjang</h2>
          </div>
          <span className="pb-1 text-xs text-[#8b806f]">
            {items.length} produk · {totalQuantity} barang
          </span>
        </div>

        {error && (
          <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="divide-y divide-[#eee6d9] border-y border-[#e9dfcf] bg-white px-4 sm:px-6">
          {items.map((item) => (
            <article key={item.id} className="group flex gap-4 py-5 sm:gap-5">
              <Link href={`/produk/${item.slug}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#f3ecdf] sm:h-28 sm:w-28">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <div className="flex h-full items-center justify-center text-[#a49a8b]">
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="16" rx="2" />
                      <circle cx="8.5" cy="9" r="1.5" />
                      <path d="m21 15-5-5L5 20" />
                    </svg>
                  </div>
                )}
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link href={`/produk/${item.slug}`} className="line-clamp-2 text-sm font-bold leading-6 text-[#07533e] transition hover:text-[#c07850] sm:text-base">
                      {item.name}
                    </Link>
                    <p className="mt-2 text-xs text-[#8b806f]">Harga satuan</p>
                    <p className="mt-1 text-sm font-semibold text-[#62584b]">{rupiah(item.price)}</p>
                  </div>

                  <button
                    type="button"
                    disabled={busy}
                    aria-label={`Hapus ${item.name}`}
                    onClick={() => {
                      if (confirm(`Hapus ${item.name} dari keranjang?`)) {
                        send(item.id, 'DELETE');
                      }
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#a36a60] transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m3 4v6m6-6v6" />
                    </svg>
                  </button>
                </div>

                {!item.available && <p className="mt-2 text-xs font-medium text-red-600">Produk tidak tersedia</p>}
                {item.available && item.quantity > item.stock && <p className="mt-2 text-xs font-medium text-red-600">Stok tersedia hanya {item.stock} barang</p>}

                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                  <div className="flex items-center rounded-full border border-[#e9dfcf] bg-[#faf8f3] p-1">
                    <button type="button" aria-label={`Kurangi jumlah ${item.name}`} className={quantityButton} disabled={busy || item.quantity <= 1} onClick={() => send(item.id, 'PATCH', { quantity: item.quantity - 1 })}>
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-[#07533e]">{item.quantity}</span>
                    <button type="button" aria-label={`Tambah jumlah ${item.name}`} className={quantityButton} disabled={busy || item.quantity >= item.stock} onClick={() => send(item.id, 'PATCH', { quantity: item.quantity + 1 })}>
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8b806f]">Subtotal</p>
                    <p className="mt-1 text-sm font-bold text-[#07533e]">{rupiah(item.subtotal)}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {busy && <p className="mt-3 text-xs text-[#8b806f]">Memperbarui keranjang...</p>}
      </section>

      {/* Ringkasan */}
      <aside className="lg:sticky lg:top-8">
        <div className="overflow-hidden rounded-[24px] border border-[#e9dfcf] bg-white shadow-[0_12px_35px_rgba(50,40,20,0.05)]">
          <div className="bg-[#07533e] px-6 py-5 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Order summary</p>
            <h2 className="mt-1 font-serif text-2xl font-bold">Ringkasan Belanja</h2>
          </div>

          <div className="p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-[#62584b]">
                <span>Jumlah produk</span>
                <span className="font-semibold">{items.length}</span>
              </div>
              <div className="flex justify-between text-sm text-[#62584b]">
                <span>Total barang</span>
                <span className="font-semibold">{totalQuantity}</span>
              </div>

              <div className="border-t border-dashed border-[#e9dfcf]" />

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-[#62584b]">Subtotal produk</span>
                <span className="font-semibold text-[#07533e]">{rupiah(subtotal)}</span>
              </div>
              <div className="flex justify-between gap-3 text-xs text-[#8b806f]">
                <span>Ongkos kirim</span>
                <span className="text-right">Dihitung saat checkout</span>
              </div>

              <div className="border-t border-dashed border-[#e9dfcf]" />

              <div>
                <p className="text-xs text-[#8b806f]">Total sementara</p>
                <p className="mt-2 font-serif text-3xl font-bold text-[#c07850]">{rupiah(subtotal)}</p>
              </div>

              {invalid ? (
                <div role="alert" className="rounded-xl bg-red-50 p-3 text-xs leading-6 text-red-700">
                  Periksa ketersediaan produk dan jumlah stok sebelum melanjutkan checkout.
                </div>
              ) : (
                <Link href="/checkout" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#07533e] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#064331] hover:shadow-lg">
                  Lanjut ke Checkout <span>→</span>
                </Link>
              )}

              <p className="text-center text-[11px] leading-5 text-[#8b806f]">Ongkos kirim dan alamat pengiriman dikonfirmasi saat checkout.</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-3 rounded-2xl bg-[#f0e9dc] p-4">
          <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-[#07533e]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <div>
            <p className="text-xs font-bold text-[#07533e]">Belanja dengan nyaman</p>
            <p className="mt-1 text-[11px] leading-5 text-[#8b806f]">Periksa detail produk dan jumlah pesanan sebelum checkout.</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
