
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/current-user';
import AddToCartButton from '@/components/AddToCartButton';

export const metadata: Metadata = {
  title: 'Detail Produk | PALUGADA',
  description: 'Temukan informasi lengkap produk UMKM lokal di PALUGADA.',
};

type Props = {
  params: Promise<{ slug: string }>;
};

const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);

async function DetailProdukContent({ params }: Props) {
  const { slug } = await params;

  const [product, currentUser] = await Promise.all([
    prisma.products.findUnique({
      where: {
        slug,
        status: 'ACTIVE',
      },
      include: {
        stores: true,
        product_categories: {
          include: {
            categories: true,
          },
        },
      },
    }),
    getCurrentUser(),
  ]);

  if (!product) notFound();

  const isAdmin = currentUser?.role === 'admin';

  const reviews = await prisma.reviews.findMany({
    where: { productId: product.id },
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: { name: true },
      },
    },
  });

  const reviewCount = reviews.length;

  const averageRating =
    reviewCount > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviewCount
      : 0;

  const price = formatRupiah(Number(product.price));
  const isAvailable = product.stock > 0;

  return (
    <main className="min-h-screen bg-[#f8f7ef] px-5 py-10 text-[#263b2e] md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">

        {/* Navigasi kembali */}
        <Link
          href="/katalog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#477b5c] transition hover:text-[#174b37]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
            <path d="M9 12h11" />
          </svg>
          Kembali ke katalog
        </Link>

        {/* Detail produk */}
        <div className="mt-8 grid items-start gap-8 md:grid-cols-2 md:gap-14">

          {/* Foto produk */}
          <section className="overflow-hidden rounded-[2rem] border border-[#e6e5d9] bg-white p-2 shadow-sm">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#edf0e8]">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center text-[#9aa895]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-14 w-14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <circle cx="8.5" cy="9" r="1.5" />
                    <path d="m21 15-5-5L5 20" />
                  </svg>
                  <p className="mt-3 text-sm">Foto produk belum tersedia</p>
                </div>
              )}

              <span className="absolute bottom-5 left-5 rounded-full bg-[#f8f7ef]/95 px-4 py-2 text-xs font-semibold text-[#174b37]">
                Produk Lokal PALUGADA
              </span>
            </div>
          </section>

          {/* Informasi produk */}
          <section className="py-2 md:py-4">

            {/* Kategori */}
            <div className="flex flex-wrap gap-2">
              {product.product_categories.map((item) => (
                <span
                  key={item.categoryId}
                  className="rounded-full bg-[#e5ecdf] px-4 py-2 text-xs font-semibold text-[#174b37]"
                >
                  {item.categories.name}
                </span>
              ))}
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#9a7951]">
              Koleksi Produk Lokal
            </p>

            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#174b37] sm:text-4xl md:text-5xl">
              {product.name}
            </h1>

            {/* Rating */}
            <a
              href="#ulasan-produk"
              className="mt-5 inline-flex items-center gap-2 text-sm transition hover:opacity-70"
            >
              <span className="text-amber-500">
                {'★'.repeat(Math.round(averageRating))}
                {'☆'.repeat(5 - Math.round(averageRating))}
              </span>
              <span className="font-semibold text-[#174b37]">
                {reviewCount > 0
                  ? averageRating.toFixed(1)
                  : 'Belum ada rating'}
              </span>
              <span className="text-[#899286]">
                ({reviewCount} ulasan)
              </span>
            </a>

            {/* Harga */}
            <div className="mt-7 rounded-2xl bg-[#e9eee3] p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#7b8978]">
                Harga Produk
              </p>
              <p className="mt-2 text-3xl font-bold text-[#174b37] sm:text-4xl">
                {price}
              </p>
            </div>

            {/* Penjual dan stok */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-b border-[#e2e6dc] pb-6">
              <div className="rounded-2xl border border-[#e6e5d9] bg-white p-4">
                <p className="text-xs text-[#899286]">Penjual</p>
                <p className="mt-2 break-words text-sm font-bold text-[#174b37]">
                  {product.stores.name}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e6e5d9] bg-white p-4">
                <p className="text-xs text-[#899286]">Ketersediaan</p>
                <p
                  className={`mt-2 text-sm font-bold ${
                    isAvailable ? 'text-[#174b37]' : 'text-red-600'
                  }`}
                >
                  {isAvailable
                    ? `${product.stock} tersedia`
                    : 'Stok habis'}
                </p>
              </div>
            </div>

            {/* Deskripsi */}
            <div className="mt-7">
              <h2 className="font-serif text-xl font-bold text-[#174b37]">
                Tentang Produk
              </h2>

              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#647263] sm:text-base sm:leading-8">
                {product.description}
              </p>
            </div>

            {/* Tombol keranjang */}
            <div className="mt-8">
              <AddToCartButton
                productId={product.id}
                stock={product.stock}
                isAdmin={isAdmin}
              />
            </div>

            <div className="mt-5">
              <Link
                href="/katalog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#477b5c] transition hover:text-[#174b37]"
              >
                Lihat produk lainnya →
              </Link>
            </div>
          </section>
        </div>

        {/* Ulasan pembeli */}
        <section id="ulasan-produk" className="mt-16 scroll-mt-8">
          <div className="rounded-[2rem] border border-[#e6e5d9] bg-white p-6 shadow-sm sm:p-9">

            <div className="flex flex-col gap-6 border-b border-[#e6e5d9] pb-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7951]">
                  Customer Experience
                </p>

                <h2 className="mt-2 font-serif text-2xl font-bold text-[#174b37] sm:text-3xl">
                  Ulasan Pembeli
                </h2>

                <p className="mt-2 text-sm text-[#899286]">
                  Pengalaman pembeli setelah menggunakan produk ini.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8f7ef] px-6 py-4 text-center sm:min-w-40">
                <p className="font-serif text-4xl font-bold text-[#174b37]">
                  {reviewCount > 0 ? averageRating.toFixed(1) : '—'}
                </p>

                <p className="mt-1 text-lg tracking-widest text-amber-500">
                  {reviewCount > 0
                    ? '★'.repeat(Math.round(averageRating))
                    : '☆☆☆☆☆'}
                </p>

                <p className="mt-1 text-xs text-[#899286]">
                  {reviewCount} ulasan pembeli
                </p>
              </div>
            </div>

            {reviewCount === 0 ? (
              <div className="py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e9eee3] text-[#477b5c]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                  </svg>
                </div>

                <h3 className="mt-4 font-serif text-lg font-bold text-[#174b37]">
                  Belum ada ulasan
                </h3>

                <p className="mt-2 text-sm text-[#899286]">
                  Jadilah pembeli pertama yang membagikan pengalaman untuk
                  produk ini.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#edf0e9]">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="py-6 first:pt-7 last:pb-1"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9eee3] font-serif text-lg font-bold text-[#174b37]">
                          {(review.user.name || 'P')
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-bold text-[#174b37]">
                            {review.user.name || 'Pembeli'}
                          </p>

                          <p className="mt-0.5 text-xs text-[#9aa395]">
                            {new Intl.DateTimeFormat('id-ID', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            }).format(review.createdAt)}
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-1 text-lg tracking-wider text-amber-500"
                        aria-label={`Rating ${review.rating} dari 5`}
                      >
                        {'★'.repeat(review.rating)}
                        <span className="text-[#ded8ce]">
                          {'☆'.repeat(5 - review.rating)}
                        </span>
                      </div>
                    </div>

                    {review.comment ? (
                      <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#647263]">
                        {review.comment}
                      </p>
                    ) : (
                      <p className="mt-4 text-sm italic text-[#a0a99b]">
                        Pembeli memberikan rating tanpa komentar.
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function DetailProduk({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#f8f7ef] px-5 py-20 text-center">
          <p className="font-semibold text-[#174b37]">
            Sedang memuat detail produk PALUGADA...
          </p>
        </main>
      }
    >
      <DetailProdukContent params={params} />
    </Suspense>
  );
}
