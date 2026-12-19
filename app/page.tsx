
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "BarudakGaul adalah marketplace untuk menemukan berbagai produk UMKM lokal Indonesia.",
};

export default function Home() {
  return (
    <div className="bg-[#fffaf1] text-[#252522]">

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">

        <div>
          <span className="inline-block rounded-full bg-[#07533e]/10 px-4 py-2 text-sm font-semibold text-[#07533e]">
            Marketplace Produk UMKM
          </span>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-[#07533e] md:text-6xl">
            Jajan di Tetangga Sendiri.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#62584b] md:text-lg">
            Temukan berbagai produk berkualitas dari pelaku UMKM lokal.
            Mulai dari makanan, minuman, kerajinan, hingga produk kreatif
            lainnya. Belanja lebih dekat, dukung usaha sekitar.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/katalog"
              className="rounded-full bg-[#c83b0a] px-7 py-3.5 font-semibold text-white transition hover:bg-[#a92f08]"
            >
              Jelajahi Produk
            </Link>

            <Link
              href="/tentang"
              className="rounded-full border border-[#07533e] px-7 py-3.5 font-semibold text-[#07533e] transition hover:bg-[#07533e] hover:text-white"
            >
              Tentang Kami
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-3 -top-3 h-full w-full rounded-3xl border-2 border-[#c83b0a]/30" />

          <div className="relative overflow-hidden rounded-3xl bg-[#e9dfcf]">
            <img
              src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&q=85"
              alt="Produk usaha lokal Indonesia"
              className="h-[320px] w-full object-cover md:h-[460px]"
            />
          </div>

          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-[#07533e] p-5 text-white shadow-xl md:-left-8">
            <p className="font-serif text-2xl font-bold">
              Lokal & Berkualitas
            </p>
            <p className="mt-1 text-sm text-white/75">
              Dukung perkembangan UMKM Indonesia
            </p>
          </div>
        </div>
      </section>

      {/* VALUE SECTION */}
      <section className="bg-[#07533e] px-5 py-16 text-white md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#e9b68c]">
              Tentang BarudakGaul
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold md:text-4xl">
              Mendukung Usaha Lokal, Menghadirkan Pilihan Istimewa.
            </h2>

            <p className="mt-5 leading-8 text-white/75">
              BarudakGaul hadir sebagai wadah untuk mempertemukan
              pelaku UMKM dengan masyarakat melalui platform marketplace
              yang mudah digunakan. Kami ingin membantu produk lokal
              lebih dikenal dan mudah dijangkau.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="border-t border-white/20 pt-6">
              <span className="font-serif text-3xl text-[#e9b68c]">01</span>
              <h3 className="mt-4 text-xl font-semibold">
                Produk Lokal
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Mengenalkan berbagai produk hasil karya pelaku UMKM.
              </p>
            </div>

            <div className="border-t border-white/20 pt-6">
              <span className="font-serif text-3xl text-[#e9b68c]">02</span>
              <h3 className="mt-4 text-xl font-semibold">
                Mudah Dijelajahi
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Membantu pengunjung menemukan produk melalui katalog
                dan fitur pencarian.
              </p>
            </div>

            <div className="border-t border-white/20 pt-6">
              <span className="font-serif text-3xl text-[#e9b68c]">03</span>
              <h3 className="mt-4 text-xl font-semibold">
                Dukung UMKM
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Mendorong perkembangan usaha lokal melalui pemasaran digital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATALOG CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c83b0a]">
          Temukan Produk Pilihanmu
        </span>

        <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-bold text-[#07533e] md:text-5xl">
          Ada Banyak Produk Lokal yang Menarik untuk Dijelajahi.
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-8 text-[#62584b]">
          Mulai perjalanan belanjamu dan temukan berbagai produk
          dari pelaku UMKM di katalog BarudakGaul.
        </p>

        <Link
          href="/katalog"
          className="mt-8 inline-flex rounded-full bg-[#07533e] px-8 py-4 font-semibold text-white transition hover:bg-[#063f30]"
        >
          Lihat Semua Produk →
        </Link>
      </section>

    </div>
  );
}
