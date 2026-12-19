
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang kamu cari tidak tersedia di BarudakGaul.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#fffaf1] px-5 py-20">
      <div className="max-w-xl text-center">
        <p className="font-serif text-8xl font-bold text-[#c83b0a]">
          404
        </p>

        <h1 className="mt-5 font-serif text-3xl font-bold text-[#07533e]">
          Produk Tidak Ditemukan
        </h1>

        <p className="mt-4 leading-8 text-[#62584b]">
          Maaf, produk atau halaman yang kamu cari tidak tersedia.
          Yuk, temukan produk menarik lainnya dari UMKM lokal.
        </p>

        <Link
          href="/katalog"
          className="mt-8 inline-flex rounded-full bg-[#07533e] px-8 py-4 font-semibold text-white transition hover:bg-[#063f30]"
        >
          Kembali ke Katalog
        </Link>
      </div>
    </main>
  );
}
