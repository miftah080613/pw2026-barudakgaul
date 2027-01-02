
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 | Halaman Tidak Ditemukan - PALUGADA',
  description:
    'Halaman yang kamu cari tidak tersedia di PALUGADA.',
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-[#f8f7ef] px-5 py-20">
      {/* Dekorasi background */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#e9eee3]" />
      <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[#e9eee3]" />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#9a7951]">
          PALUGADA — Pasar Lokal, Segala Ada
        </span>

        <p className="mt-8 font-serif text-8xl font-bold leading-none text-[#174b37] md:text-9xl">
          404
        </p>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#9a7951]" />

        <h1 className="mt-7 font-serif text-3xl font-bold leading-tight text-[#174b37] md:text-4xl">
          Sepertinya Halaman Ini Tersesat.
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-8 text-[#647263] md:text-base">
          Maaf, halaman yang kamu cari tidak ditemukan atau mungkin
          sudah dipindahkan. Jangan khawatir, masih banyak produk
          lokal menarik yang bisa kamu jelajahi.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-[#174b37] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#103b2b]"
          >
            ← Kembali ke Beranda
          </Link>

          <Link
            href="/katalog"
            className="inline-flex items-center rounded-full border border-[#174b37]/20 bg-white px-8 py-4 text-sm font-semibold text-[#174b37] transition hover:bg-[#e9eee3]"
          >
            Jelajahi Katalog
          </Link>
        </div>

        <p className="mt-12 text-xs font-medium tracking-wide text-[#9aa395]">
          Temukan cerita di setiap produk lokal.
        </p>
      </div>
    </main>
  );
}
