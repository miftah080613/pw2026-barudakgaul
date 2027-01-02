'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import type { CartItem } from '@/lib/cart';
import { rupiah } from '@/lib/format';

type Notice = {
  type: 'success' | 'warning';
  message: string;
  detail: string;
};

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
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

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

function OrderProgress() {
  return (
    <section className="mb-6 w-full rounded-2xl border border-[#e9dfcf] bg-white px-3 py-4 shadow-sm sm:px-5 sm:py-5">
      <h3 className="mb-4 text-center text-sm font-bold text-[#07533e] sm:mb-5 sm:text-left">Proses Pemesanan</h3>

      <div className="relative grid grid-cols-3 items-start">
        <div className="absolute left-[16.666%] right-[16.666%] top-4 h-[2px] rounded-full bg-[#eee9df]" />
        <div className="absolute left-[16.666%] top-4 h-[2px] w-[33.333%] rounded-full bg-[#07865d]" />

        <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07865d] text-white ring-4 ring-white sm:h-9 sm:w-9">
            <CartIcon />
          </div>
          <span className="text-[10px] font-bold leading-tight text-[#07533e] sm:text-xs">1. Keranjang</span>
        </div>

        <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f0e6] text-[#99958b] ring-4 ring-white sm:h-9 sm:w-9">
            <CheckoutIcon />
          </div>
          <span className="text-[10px] font-medium leading-tight text-[#99958b] sm:text-xs">2. Checkout</span>
        </div>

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

function EmptyCart() {
  return (
    <section className="flex min-h-[290px] w-full flex-col items-center justify-center rounded-[22px] border border-[#e9dfcf] bg-white px-5 py-9 text-center sm:min-h-[330px] sm:rounded-[26px] sm:px-8 sm:py-12">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e] sm:h-16 sm:w-16">
        <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 3h2l2.2 11.5a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20 8H6" />
          <circle cx="10" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>
      </div>

      <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">YOUR SHOPPING BAG</p>

      <h2 className="mt-2 font-serif text-xl font-bold text-[#07533e] sm:text-2xl">Keranjangmu masih kosong</h2>

      <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-[#8b806f] sm:text-sm sm:leading-7">Temukan produk menarik dari pelaku UMKM lokal dan mulai belanja.</p>

      <Link href="/katalog" className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full bg-[#07533e] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#064331] active:scale-[0.98] sm:mt-6 sm:text-sm">
        Mulai Belanja <span className="ml-1">→</span>
      </Link>
    </section>
  );
}

export default function CartClient({ items, subtotal }: { items: CartItem[]; subtotal: number }) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [notice, setNotice] = useState<Notice | null>(null);

  const busy = sending || refreshing;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const invalid = items.some((item) => !item.available || item.quantity > item.stock || item.stock < 1);

  async function send(id: string, method: 'PATCH' | 'DELETE', body?: object) {
    setSending(true);
    setError('');
    setNotice(null);

    try {
      const res = await fetch(`/api/cart/${id}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: body ? JSON.stringify(body) : undefined,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || 'Gagal memperbarui keranjang.');
        return;
      }

      if (method === 'PATCH' && body && 'quantity' in body) {
        const quantity = Number(body.quantity);
        const item = items.find((entry) => entry.id === id);

        if (item) {
          const remaining = Math.max(item.stock - quantity, 0);

          setNotice({
            type: remaining === 0 ? 'warning' : 'success',
            message: remaining === 0 ? 'Stok sudah maksimal' : 'Jumlah berhasil diperbarui',
            detail: remaining === 0 ? `Jumlah pesanan sudah mencapai batas stok (${item.stock} barang).` : remaining === 1 ? 'Stok tersisa 1 barang.' : `Stok tersedia ${item.stock} barang. Sisa stok ${remaining} barang.`,
          });
        }
      }

      startTransition(() => router.refresh());
    } catch {
      setError('Gagal terhubung ke server. Periksa koneksi internet.');
    } finally {
      setSending(false);
    }
  }

  const quantityButton = 'flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold text-[#07533e] transition-all duration-200 hover:bg-[#07533e]/10 disabled:cursor-not-allowed disabled:opacity-30';

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="grid w-full min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">
      <section className="w-full min-w-0">
        <OrderProgress />

        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Pilihan kamu</p>
            <h2 className="mt-1 font-serif text-xl font-bold text-[#07533e] sm:text-2xl">Produk di keranjang</h2>
          </div>

          <span className="pb-1 text-[11px] text-[#8b806f] sm:text-xs">
            {items.length} produk · {totalQuantity} barang
          </span>
        </div>

        {error && (
          <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="w-full divide-y divide-[#eee6d9] overflow-hidden rounded-2xl border-y border-[#e9dfcf] bg-white px-3 sm:rounded-[20px] sm:px-5 md:px-6">
          {items.map((item) => {
            const atMaximum = item.quantity >= item.stock;
            const remaining = Math.max(item.stock - item.quantity, 0);

            return (
              <article key={item.id} className="flex min-w-0 gap-3 py-4 sm:gap-5 sm:py-5">
                <Link href={`/produk/${item.slug}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f3ecdf] sm:h-24 sm:w-24 md:h-28 md:w-28 md:rounded-2xl">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#a49a8b]">
                      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="16" rx="2" />
                        <circle cx="8.5" cy="9" r="1.5" />
                        <path d="m21 15-5-5L5 20" />
                      </svg>
                    </div>
                  )}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex min-w-0 items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <Link href={`/produk/${item.slug}`} className="line-clamp-2 break-words text-sm font-bold leading-5 text-[#07533e] transition hover:text-[#c07850] sm:text-base sm:leading-6">
                        {item.name}
                      </Link>

                      <p className="mt-2 text-[11px] text-[#8b806f] sm:text-xs">Harga satuan</p>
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
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#a36a60] transition hover:bg-red-50 hover:text-red-700 disabled:opacity-40 sm:h-9 sm:w-9"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m3 4v6m6-6v6" />
                      </svg>
                    </button>
                  </div>

                  {!item.available && <p className="mt-2 text-xs font-medium text-red-600">Produk tidak tersedia</p>}

                  {item.available && item.quantity > item.stock && <p className="mt-2 text-xs font-medium text-red-600">Stok tersedia hanya {item.stock} barang</p>}

                  <div className="mt-4 flex flex-wrap items-end justify-between gap-x-3 gap-y-3 sm:mt-auto sm:pt-4">
                    <div className="min-w-0">
                      <div className="inline-flex items-center rounded-full border border-[#e9dfcf] bg-[#faf8f3] p-1">
                        <button
                          type="button"
                          aria-label={`Kurangi jumlah ${item.name}`}
                          className={quantityButton}
                          disabled={busy || item.quantity <= 1}
                          onClick={() =>
                            send(item.id, 'PATCH', {
                              quantity: item.quantity - 1,
                            })
                          }
                        >
                          −
                        </button>

                        <span className="w-8 text-center text-sm font-bold text-[#07533e]">{item.quantity}</span>

                        <button
                          type="button"
                          aria-label={`Tambah jumlah ${item.name}`}
                          title={atMaximum ? 'Stok sudah maksimal' : 'Tambah jumlah'}
                          className={quantityButton}
                          disabled={busy || atMaximum || !item.available}
                          onClick={() =>
                            send(item.id, 'PATCH', {
                              quantity: item.quantity + 1,
                            })
                          }
                        >
                          +
                        </button>
                      </div>

                      {atMaximum ? (
                        <p className="mt-2 text-[10px] font-semibold leading-4 text-amber-700 sm:text-[11px]">Stok sudah maksimal · {item.stock} barang</p>
                      ) : (
                        <p className="mt-2 text-[10px] leading-4 text-[#8b806f] sm:text-[11px]">{remaining === 1 ? 'Stok tersisa 1 barang' : `Stok tersedia ${item.stock} barang`}</p>
                      )}
                    </div>

                    <div className="min-w-0 text-right">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-[#8b806f] sm:text-[10px]">Subtotal</p>
                      <p className="mt-1 break-words text-xs font-bold text-[#07533e] sm:text-sm">{rupiah(item.subtotal)}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {notice && (
          <div role="status" className={`mt-4 rounded-xl border p-3 text-xs leading-5 ${notice.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
            <p className="font-bold">{notice.message}</p>
            <p className="mt-1">{notice.detail}</p>
          </div>
        )}

        {busy && <p className="mt-3 text-xs text-[#8b806f]">Memperbarui keranjang...</p>}
      </section>

      <aside className="w-full min-w-0 lg:sticky lg:top-8">
        <div className="overflow-hidden rounded-[24px] border border-[#e9dfcf] bg-white shadow-[0_12px_35px_rgba(50,40,20,0.05)]">
          <div className="bg-[#07533e] px-5 py-5 text-white sm:px-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Order summary</p>
            <h2 className="mt-1 font-serif text-2xl font-bold">Ringkasan Belanja</h2>
          </div>

          <div className="p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                <span>Jumlah produk</span>
                <span className="font-semibold">{items.length}</span>
              </div>

              <div className="flex justify-between gap-3 text-sm text-[#62584b]">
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
                <p className="mt-2 break-words font-serif text-3xl font-bold text-[#c07850]">{rupiah(subtotal)}</p>
              </div>

              {invalid ? (
                <div role="alert" className="rounded-xl bg-red-50 p-3 text-xs leading-6 text-red-700">
                  Periksa ketersediaan produk dan jumlah stok sebelum melanjutkan checkout.
                </div>
              ) : (
                <Link href="/checkout" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#07533e] px-5 py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#064331] active:scale-[0.98]">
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

          <div className="min-w-0">
            <p className="text-xs font-bold text-[#07533e]">Belanja dengan nyaman</p>
            <p className="mt-1 text-[11px] leading-5 text-[#8b806f]">Periksa detail produk dan jumlah pesanan sebelum checkout.</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
