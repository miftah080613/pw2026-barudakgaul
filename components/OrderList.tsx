import Link from 'next/link';
import { listOrders } from '@/lib/orders';
import { rupiah, tanggal } from '@/lib/format';
import { STATUS_LABEL, type OrderStatus } from '@/lib/order-status';
import StatusActions from './StatusActions';

export type OrderSearch = {
  cari?: string;
  status?: string;
  page?: string;
};

function statusStyle(status: string) {
  switch (status) {
    case 'PENDING':
      return 'border-[#f0d7b1] bg-[#fff4e5] text-[#b66b20]';
    case 'PROCESSING':
      return 'border-[#eadba5] bg-[#fff7dc] text-[#98701c]';
    case 'SHIPPED':
      return 'border-[#c7e0f1] bg-[#eaf4fb] text-[#31739b]';
    case 'COMPLETED':
      return 'border-[#c8e5d2] bg-[#e9f5ed] text-[#28764b]';
    case 'CANCELLED':
      return 'border-[#f0d0c9] bg-[#fff0ed] text-[#b94c3c]';
    default:
      return 'border-[#e2ded5] bg-[#f2f0eb] text-[#716b60]';
  }
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  );
}

function EmptyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7h18v13H3z" />
      <path d="M3 7l2-4h14l2 4M9 12h6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default async function OrderList({ userId, search, basePath }: { userId?: string; search: OrderSearch; basePath: string }) {
  const isAdmin = !userId;

  const { orders, page, totalPages } = await listOrders({
    userId,
    cari: search.cari,
    status: search.status,
    page: Number(search.page ?? 1),
  });

  const href = (to: number) =>
    `${basePath}?${new URLSearchParams({
      cari: search.cari ?? '',
      status: search.status ?? '',
      page: String(to),
    })}`;

  const field =
    'min-h-12 w-full rounded-xl border border-[#e9dfcf] bg-[#fffdf9] px-4 py-3 text-sm text-[#62584b] outline-none transition placeholder:text-[#aaa08f] focus:border-[#07533e] focus:bg-white focus:ring-2 focus:ring-[#07533e]/10';

  return (
    <div className="space-y-7">
      {/* Pencarian dan filter */}
      <section className="rounded-[22px] border border-[#e9dfcf] bg-white p-5 shadow-[0_8px_25px_rgba(50,40,20,0.035)] sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e]">
            <SearchIcon />
          </div>

          <div>
            <h2 className="font-serif text-lg font-bold text-[#07533e]">{isAdmin ? 'Cari Pesanan' : 'Temukan Pesananmu'}</h2>

            <p className="mt-1 text-xs text-[#8b806f]">Cari nomor pesanan atau gunakan filter status.</p>
          </div>
        </div>

        <form action={basePath} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_190px_auto]">
          <input name="cari" defaultValue={search.cari} placeholder="Nomor pesanan / nama penerima..." className={field} />

          <select name="status" defaultValue={search.status ?? ''} className={field}>
            <option value="">Semua status</option>

            {Object.entries(STATUS_LABEL).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#07533e] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#064331] hover:shadow-md active:scale-95"
          >
            <SearchIcon />
            Cari
          </button>
        </form>
      </section>

      {/* Judul daftar pesanan */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">{isAdmin ? 'Order Management' : 'Order History'}</p>

            <h2 className="mt-1 font-serif text-2xl font-bold text-[#07533e]">{isAdmin ? 'Daftar Pesanan' : 'Pesanan Saya'}</h2>

            <p className="mt-2 text-sm text-[#8b806f]">{orders.length > 0 ? `${orders.length} pesanan ditampilkan pada halaman ini` : 'Belum ada pesanan untuk ditampilkan'}</p>
          </div>

          {orders.length > 0 && (
            <div className="rounded-full border border-[#e9dfcf] bg-white px-4 py-2 text-xs font-semibold text-[#07533e]">
              Halaman {page} / {totalPages}
            </div>
          )}
        </div>

        {/* Tampilan ketika belum ada pesanan */}
        {orders.length === 0 && (
          <div className="rounded-[24px] border border-[#e9dfcf] bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e]">
              <EmptyIcon />
            </div>

            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Order history</p>

            <h3 className="mt-2 font-serif text-2xl font-bold text-[#07533e]">Belum Ada Pesanan</h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-[#8b806f]">
              {isAdmin ? 'Pesanan pelanggan akan muncul di sini ketika transaksi berhasil dibuat.' : 'Pesanan yang kamu buat akan muncul di halaman ini. Yuk, temukan produk menarik dari UMKM lokal.'}
            </p>

            {!isAdmin && (
              <Link href="/katalog" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#07533e] px-7 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#064331]">
                Mulai Belanja →
              </Link>
            )}
          </div>
        )}

        {/* Kartu daftar pesanan */}
        {orders.map((order) => (
          <article
            key={order.id}
            className="group overflow-hidden rounded-[22px] border border-[#e9dfcf] bg-white shadow-[0_5px_20px_rgba(50,40,20,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d9cbb6] hover:shadow-[0_12px_30px_rgba(50,40,20,0.07)]"
          >
            <div className="p-5 sm:p-6">
              {/* Bagian informasi utama */}
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#c07850]" />

                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Nomor Pesanan</p>
                  </div>

                  <Link href={`/orders/${order.id}`} className="mt-2 inline-block break-all font-serif text-lg font-bold text-[#07533e] transition hover:text-[#c07850] sm:text-xl">
                    {order.orderNumber}
                  </Link>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#8b806f]">
                    <CalendarIcon />
                    <span>{tanggal(order.createdAt)}</span>
                  </div>

                  {isAdmin && (
                    <div className="mt-3 inline-flex flex-wrap items-center gap-2 rounded-lg bg-[#faf7ef] px-3 py-2 text-xs text-[#62584b]">
                      <span className="text-[#8b806f]">Penerima:</span>
                      <span className="font-semibold text-[#07533e]">{order.recipientName}</span>
                    </div>
                  )}
                </div>

                {/* Status dan nominal */}
                <div className="flex flex-row items-center justify-between gap-4 border-t border-[#f0e9dd] pt-4 sm:justify-start sm:border-0 sm:pt-0 lg:min-w-[220px] lg:flex-col lg:items-end">
                  <div className="lg:text-right">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#8b806f]">Status Pesanan</p>

                    <span className={`inline-flex rounded-full border px-3.5 py-2 text-xs font-bold ${statusStyle(order.status)}`}>{STATUS_LABEL[order.status as OrderStatus] ?? order.status}</span>
                  </div>

                  <div className="lg:text-right">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8b806f]">Total Pembayaran</p>

                    <p className="mt-1 font-serif text-xl font-bold text-[#07533e]">{rupiah(Number(order.total))}</p>
                  </div>
                </div>
              </div>

              {/* Bagian tindakan */}
              <div className="mt-5 flex flex-col gap-4 border-t border-dashed border-[#e9dfcf] pt-5 lg:flex-row lg:items-center lg:justify-between">
                <Link
                  href={`/orders/${order.id}`}
                  className="group/detail inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#07533e] px-6 py-2.5 text-sm font-semibold text-[#07533e] transition-all duration-200 hover:bg-[#07533e] hover:text-white active:scale-95"
                >
                  Lihat Detail Pesanan
                  <ArrowIcon />
                </Link>

                {isAdmin && (
                  <div className="rounded-xl bg-[#faf7ef] p-3 sm:p-4">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b806f]">Tindakan Admin</p>

                    <StatusActions orderId={order.id} status={order.status} isAdmin />
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Pagination */}
      {orders.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#e9dfcf] bg-white px-4 py-4 sm:px-6">
          {page > 1 ? (
            <Link href={href(page - 1)} className="rounded-full border border-[#e9dfcf] px-5 py-2.5 text-sm font-semibold text-[#07533e] transition hover:bg-[#f5efe3]">
              ← Sebelumnya
            </Link>
          ) : (
            <span />
          )}

          <span className="text-xs font-medium text-[#8b806f]">
            Halaman {page} dari {totalPages}
          </span>

          {page < totalPages ? (
            <Link href={href(page + 1)} className="rounded-full border border-[#e9dfcf] px-5 py-2.5 text-sm font-semibold text-[#07533e] transition hover:bg-[#f5efe3]">
              Berikutnya →
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}
    </div>
  );
}
