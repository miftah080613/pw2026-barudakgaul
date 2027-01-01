import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/api';
import { rupiah, tanggal } from '@/lib/format';
import { STATUS_LABEL, type OrderStatus } from '@/lib/order-status';
import StatusActions from '@/components/StatusActions';
import ReviewForm from '@/components/ReviewForm';

export const metadata: Metadata = {
  title: 'Detail Pesanan',
  description: 'Rincian produk, alamat, dan status pesanan.',
};

const statusSteps = [
  {
    status: 'PENDING',
    label: 'Pesanan dibuat',
    description: 'Pesanan berhasil diterima sistem.',
  },
  {
    status: 'PROCESSING',
    label: 'Sedang diproses',
    description: 'Pesanan sedang disiapkan oleh penjual.',
  },
  {
    status: 'SHIPPED',
    label: 'Dalam pengiriman',
    description: 'Pesanan sedang menuju alamat tujuan.',
  },
  {
    status: 'COMPLETED',
    label: 'Pesanan selesai',
    description: 'Pesanan telah selesai diterima.',
  },
];

function getStatusColor(status: string) {
  switch (status) {
    case 'COMPLETED':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
    case 'SHIPPED':
      return 'bg-sky-50 text-sky-700 ring-sky-200';
    case 'PROCESSING':
      return 'bg-amber-50 text-amber-700 ring-amber-200';
    case 'CANCELLED':
      return 'bg-red-50 text-red-700 ring-red-200';
    default:
      return 'bg-orange-50 text-orange-700 ring-orange-200';
  }
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export default async function DetailPesananPage({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireUser();
  const { id } = await params;
  const isAdmin = user.role === 'admin';

  const order = await prisma.order.findFirst({
    where: {
      id,
      ...(isAdmin ? {} : { userId: user.id }),
    },
    include: {
      items: true,
    },
  });

  if (!order) notFound();

  const status = order.status as OrderStatus;
  const isCancelled = order.status === 'CANCELLED';
  const currentStep = statusSteps.findIndex((step) => step.status === order.status);

  const backPath = isAdmin ? '/dashboard/pesanan' : '/orders';

  const existingReviews =
    !isAdmin && order.status === 'COMPLETED'
      ? await prisma.reviews.findMany({
          where: {
            userId: user.id,
            productId: {
              in: order.items.map((item) => item.productId),
            },
          },
          select: {
            productId: true,
            rating: true,
            comment: true,
          },
        })
      : [];

  return (
    <main className="min-h-screen bg-[#faf7ef] px-5 py-8 text-[#252522] md:px-8 md:py-10">
      <div className="mx-auto max-w-5xl">
        <Link href={backPath} className="group inline-flex items-center gap-2 text-sm font-semibold text-[#07533e] transition hover:text-[#c07850]">
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          {isAdmin ? 'Kembali ke pesanan' : 'Kembali ke riwayat pesanan'}
        </Link>

        {/* Header konfirmasi */}
        <header className="relative mt-6 overflow-hidden rounded-[28px] bg-[#07533e] px-6 py-8 text-white sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e8b99a] ring-1 ring-white/20">
              <CheckIcon />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e8b99a]">PALUGADA · ORDER INFORMATION</p>

              <h1 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">{isCancelled ? 'Pesanan Dibatalkan' : 'Detail Pesanan'}</h1>

              <p className="mt-2 text-sm text-white/70">{isCancelled ? 'Pesanan ini telah dibatalkan.' : 'Terima kasih telah berbelanja produk UMKM lokal.'}</p>
            </div>
          </div>

          <div className="relative z-10 mt-7 border-t border-white/15 pt-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">Nomor pesanan</p>
            <p className="mt-2 break-all text-base font-bold tracking-wide sm:text-lg">{order.orderNumber}</p>
            <p className="mt-2 text-xs text-white/65">Dibuat pada {tanggal(order.createdAt)}</p>
          </div>
        </header>

        {/* Status */}
        <section className="mt-6 rounded-[24px] border border-[#e9dfcf] bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Order status</p>
              <h2 className="mt-1 font-serif text-xl font-bold text-[#07533e]">Perkembangan Pesanan</h2>
            </div>

            <span className={`inline-flex rounded-full px-4 py-2 text-xs font-bold ring-1 ${getStatusColor(order.status)}`}>{STATUS_LABEL[status] ?? order.status}</span>
          </div>

          {isCancelled ? (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm leading-6 text-red-700">Pesanan ini sudah dibatalkan dan tidak melanjutkan proses pengiriman.</div>
          ) : (
            <div className="mt-7 grid gap-5 sm:grid-cols-4">
              {statusSteps.map((step, index) => {
                const active = currentStep >= index;

                return (
                  <div key={step.status} className="relative">
                    <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${active ? 'bg-[#07533e] text-white' : 'bg-[#f0eadd] text-[#9b907e]'}`}>{active ? <CheckIcon /> : index + 1}</div>

                      <div>
                        <p className={`text-sm font-bold ${active ? 'text-[#07533e]' : 'text-[#a39a8c]'}`}>{step.label}</p>
                        <p className="mt-1 text-xs leading-5 text-[#8b806f]">{step.description}</p>
                      </div>
                    </div>

                    {index !== statusSteps.length - 1 && <div className="absolute left-[17px] top-10 hidden h-px w-[calc(100%-10px)] bg-[#e9dfcf] sm:block" />}
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-6 border-t border-[#f0e9dd] pt-5">
            <StatusActions orderId={order.id} status={order.status} isAdmin={isAdmin} />
          </div>
        </section>

        {/* Produk dan pembayaran */}
        <section className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-[24px] border border-[#e9dfcf] bg-white p-5 shadow-sm sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Purchased items</p>

            <h2 className="mt-1 font-serif text-xl font-bold text-[#07533e]">Produk Pesanan</h2>

            <div className="mt-5 divide-y divide-dashed divide-[#e9dfcf]">
              {order.items.map((item) => {
                const existingReview = existingReviews.find((review) => review.productId === item.productId);

                return (
                  <div key={item.id} className="py-4">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#07533e]">{item.productName}</p>
                        <p className="mt-1 text-xs text-[#8b806f]">
                          {item.quantity} barang × {rupiah(Number(item.unitPrice))}
                        </p>
                      </div>

                      <p className="shrink-0 text-sm font-bold text-[#62584b]">{rupiah(Number(item.lineTotal))}</p>
                    </div>

                    {!isAdmin && order.status === 'COMPLETED' && <ReviewForm orderId={order.id} productId={item.productId} productName={item.productName} existingReview={existingReview ?? null} />}
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="h-fit overflow-hidden rounded-[24px] border border-[#e9dfcf] bg-white shadow-sm lg:sticky lg:top-8">
            <div className="bg-[#07533e] px-5 py-5 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Payment summary</p>
              <h2 className="mt-1 font-serif text-xl font-bold">Ringkasan Pembayaran</h2>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                <span>Subtotal produk</span>
                <span className="font-semibold">{rupiah(Number(order.subtotal))}</span>
              </div>

              <div className="flex justify-between gap-3 text-sm text-[#62584b]">
                <span>Ongkos kirim</span>
                <span className="font-semibold">{rupiah(Number(order.shippingCost))}</span>
              </div>

              <div className="border-t border-dashed border-[#e9dfcf]" />

              <div>
                <p className="text-xs text-[#8b806f]">Total pembayaran</p>
                <p className="mt-2 font-serif text-3xl font-bold text-[#c07850]">{rupiah(Number(order.total))}</p>
              </div>
            </div>
          </aside>
        </section>

        {/* Alamat pengiriman */}
        <section className="mt-6 rounded-[24px] border border-[#e9dfcf] bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">Shipping information</p>
              <h2 className="mt-1 font-serif text-xl font-bold text-[#07533e]">Alamat Pengiriman</h2>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-[#faf7ef] p-5 text-sm leading-7 text-[#62584b]">
            <p className="font-bold text-[#07533e]">{order.recipientName}</p>
            <p>{order.phone}</p>
            <p className="mt-2">{order.address}</p>
            <p>
              {order.village}, {order.district}, {order.city}, {order.province} {order.postalCode}
            </p>

            {order.notes && (
              <div className="mt-4 border-t border-[#e9dfcf] pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8b806f]">Catatan pesanan</p>
                <p className="mt-1">{order.notes}</p>
              </div>
            )}
          </div>
        </section>

        {/* Navigasi bawah */}
        <div className="flex flex-col gap-3 pb-6 pt-2 sm:flex-row">
          {!isAdmin && (
            <Link href="/orders" className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-[#07533e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#064331]">
              Lihat Riwayat Pesanan
            </Link>
          )}

          <Link
            href={isAdmin ? '/dashboard/pesanan' : '/katalog'}
            className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-[#07533e] px-6 py-3 text-sm font-bold text-[#07533e] transition hover:bg-[#07533e] hover:text-white"
          >
            {isAdmin ? 'Kembali ke Dashboard' : 'Lanjut Belanja'}
          </Link>
        </div>
      </div>
    </main>
  );
}
