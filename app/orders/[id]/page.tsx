import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/api';
import { prisma } from '@/lib/prisma';
import { STATUS_LABEL, type OrderStatus } from '@/lib/order-status';
import StatusActions from '@/components/StatusActions';

export const metadata: Metadata = {
  title: 'Detail Pesanan',
  description: 'Detail dan informasi pesanan PALUGADA.',
};

type PageProps = {
  params: Promise<{ id: string }>;
};

function rupiah(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

function OrderIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

function Progress() {
  return (
    <section className="w-full rounded-2xl border border-[#e9dfcf] bg-white px-3 py-4 shadow-sm sm:px-5 sm:py-5">
      <h2 className="mb-4 text-center text-sm font-bold text-[#07533e] sm:mb-5 sm:text-left">Proses Pemesanan</h2>

      <div className="relative grid grid-cols-3 items-start">
        <div className="absolute left-[16.666%] right-[16.666%] top-4 h-[2px] rounded-full bg-[#eee9df]" />
        <div className="absolute left-[16.666%] top-4 h-[2px] w-[66.666%] rounded-full bg-[#07865d]" />

        <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07865d] text-white ring-4 ring-white sm:h-9 sm:w-9">
            <CheckIcon />
          </div>
          <span className="text-[10px] font-semibold leading-tight text-[#07865d] sm:text-xs">1. Keranjang</span>
        </div>

        <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07865d] text-white ring-4 ring-white sm:h-9 sm:w-9">
            <CheckIcon />
          </div>
          <span className="text-[10px] font-semibold leading-tight text-[#07865d] sm:text-xs">2. Checkout</span>
        </div>

        <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07865d] text-white ring-4 ring-white sm:h-9 sm:w-9">
            <OrderIcon />
          </div>
          <span className="text-[10px] font-bold leading-tight text-[#07533e] sm:text-xs">3. Pesanan</span>
        </div>
      </div>
    </section>
  );
}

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

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-[#8b806f]">{label}</p>
      <div className="mt-1 break-words text-sm font-semibold leading-6 text-[#514b40]">{children}</div>
    </div>
  );
}

export default async function OrderDetailPage({ params }: PageProps) {
  const { user } = await requireUser();
  const { id } = await params;

  const isAdmin = user.role === 'admin';

  // Admin dapat melihat semua pesanan.
  // Pembeli hanya dapat melihat pesanan miliknya.
  const order = await prisma.order.findFirst({
    where: {
      id,
      ...(isAdmin ? {} : { userId: user.id }),
    },
    include: {
      items: true,
    },
  });

  if (!order) {
    notFound();
  }

  const subtotal = Number(order.subtotal);
  const shippingCost = Number(order.shippingCost);
  const total = Number(order.total);

  const orderDate = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(order.createdAt);

  const cancelled = order.status === 'CANCELLED';

  const currentStatus = STATUS_LABEL[order.status as OrderStatus] ?? order.status;

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#faf7ef] px-4 py-6 text-[#252522] sm:px-6 sm:py-8 md:px-8 md:py-10">
      <div className="mx-auto w-full max-w-5xl min-w-0">
        {/* Navigasi kembali */}
        <div className="mb-4">
          <Link
            href={isAdmin ? '/dashboard/pesanan' : '/orders'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dedbd1] bg-white px-3 py-1.5 text-xs font-semibold text-[#07533e] transition-colors hover:border-[#07533e] hover:bg-[#f1f5f0]"
          >
            <span aria-hidden="true">←</span>
            {isAdmin ? 'Kembali ke daftar pesanan' : 'Kembali'}
          </Link>
        </div>

        <Progress />

        {/* Header detail pesanan */}
        <section className="relative mt-6 overflow-hidden rounded-[24px] bg-[#07533e] px-5 py-8 text-center text-white sm:mt-7 sm:rounded-[28px] sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-16 -bottom-28 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative z-10">
            <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16 ${cancelled ? 'bg-red-100 text-red-700' : 'bg-white text-[#07865d]'}`}>
              {cancelled ? <span className="text-2xl font-bold">!</span> : <CheckIcon />}
            </div>

            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e8b99a] sm:tracking-[0.25em]">PALUGADA · LOCAL MARKETPLACE</p>

            <h1 className="mt-3 break-words font-serif text-2xl font-bold sm:text-4xl">Detail Pesanan</h1>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/75 sm:leading-7">{isAdmin ? 'Periksa informasi dan kelola status pesanan pelanggan.' : 'Lihat informasi lengkap dan perkembangan pesananmu.'}</p>

            <div className="mx-auto mt-6 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 sm:px-5">
              <span className="text-xs text-white/70">Nomor pesanan</span>
              <span className="break-all text-xs font-bold sm:text-sm">{order.orderNumber}</span>
            </div>
          </div>
        </section>

        <div className="mt-6 grid w-full min-w-0 items-start gap-5 lg:mt-7 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6">
          {/* Kolom informasi */}
          <section className="min-w-0 space-y-4 sm:space-y-5">
            {/* Status pesanan */}
            <section className="min-w-0 rounded-[22px] border border-[#e9dfcf] bg-white p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Order status</p>
                  <h2 className="mt-1 font-serif text-xl font-bold text-[#07533e]">Status Pesanan</h2>
                </div>

                <span className={`max-w-full rounded-full border px-3 py-2 text-[11px] font-bold sm:text-xs ${statusStyle(order.status)}`}>{currentStatus}</span>
              </div>

              <div className="mt-5 grid min-w-0 gap-4 border-t border-[#eee6d9] pt-5 sm:grid-cols-2">
                <DetailRow label="Tanggal pesanan">{orderDate}</DetailRow>

                <DetailRow label="Nomor pesanan">{order.orderNumber}</DetailRow>
              </div>

              {/* Tindakan admin langsung di detail pesanan */}
              {isAdmin && (
                <div className="mt-5 border-t border-dashed border-[#e9dfcf] pt-4">
                  <StatusActions orderId={order.id} status={order.status} isAdmin />
                </div>
              )}
            </section>

            {/* Informasi pengiriman */}
            <section className="min-w-0 rounded-[22px] border border-[#e9dfcf] bg-white p-4 sm:p-6">
              <h2 className="font-serif text-xl font-bold text-[#07533e]">Informasi Pengiriman</h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <DetailRow label="Nama penerima">{order.recipientName}</DetailRow>

                <DetailRow label="Nomor HP">{order.phone}</DetailRow>

                <div className="sm:col-span-2">
                  <DetailRow label="Alamat lengkap">
                    {order.address}, {order.village}, {order.district}, {order.city}, {order.province}, {order.postalCode}
                  </DetailRow>
                </div>

                {order.notes && (
                  <div className="sm:col-span-2">
                    <DetailRow label="Catatan pesanan">{order.notes}</DetailRow>
                  </div>
                )}
              </div>
            </section>

            {/* Produk yang dipesan */}
            <section className="min-w-0 rounded-[22px] border border-[#e9dfcf] bg-white p-4 sm:p-6">
              <h2 className="font-serif text-xl font-bold text-[#07533e]">Produk yang Dipesan</h2>

              <div className="mt-4 divide-y divide-[#eee6d9]">
                {order.items.map((item) => (
                  <div key={item.id} className="flex min-w-0 items-start justify-between gap-3 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-sm font-semibold text-[#07533e]">{item.productName}</p>
                      <p className="mt-1 text-xs text-[#8b806f]">
                        {item.quantity} barang × {rupiah(Number(item.unitPrice))}
                      </p>
                    </div>

                    <p className="shrink-0 text-right text-xs font-bold text-[#514b40] sm:text-sm">{rupiah(Number(item.lineTotal))}</p>
                  </div>
                ))}
              </div>
            </section>
          </section>

          {/* Ringkasan pembayaran */}
          <aside className="h-fit min-w-0 overflow-hidden rounded-[24px] border border-[#e9dfcf] bg-white shadow-[0_12px_35px_rgba(50,40,20,0.05)] lg:sticky lg:top-8">
            <div className="bg-[#07533e] px-5 py-5 text-white sm:px-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Order summary</p>
              <h2 className="mt-1 font-serif text-2xl font-bold">Ringkasan Pesanan</h2>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                <span>Jumlah produk</span>
                <span className="font-semibold">{order.items.length}</span>
              </div>

              <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                <span>Total barang</span>
                <span className="font-semibold">{order.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>

              <div className="border-t border-dashed border-[#e9dfcf]" />

              <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                <span>Subtotal produk</span>
                <span className="font-semibold">{rupiah(subtotal)}</span>
              </div>

              <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                <span>Ongkos kirim</span>
                <span className="font-semibold">{rupiah(shippingCost)}</span>
              </div>

              <div className="border-t border-dashed border-[#e9dfcf]" />

              <div>
                <p className="text-xs text-[#8b806f]">Total pesanan</p>
                <p className="mt-2 break-words font-serif text-3xl font-bold text-[#c07850]">{rupiah(total)}</p>
              </div>

              <div className="rounded-xl bg-[#f3ecdf] p-4">
                <p className="text-xs font-bold text-[#07533e]">Informasi</p>
                <p className="mt-1 text-xs leading-5 text-[#8b806f]">Status pesanan dapat berubah sesuai proses pengelolaan pesanan oleh admin.</p>
              </div>

              <Link href={isAdmin ? '/dashboard/pesanan' : '/orders'} className="flex min-h-11 w-full items-center justify-center rounded-full bg-[#07533e] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#064331]">
                {isAdmin ? 'Kembali ke Daftar Pesanan' : 'Lihat Riwayat Pesanan'}
              </Link>

              {!isAdmin && (
                <Link href="/katalog" className="block text-center text-xs font-semibold text-[#07533e] transition hover:text-[#c07850]">
                  ← Kembali Belanja
                </Link>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
