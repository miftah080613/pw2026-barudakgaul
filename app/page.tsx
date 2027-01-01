import type { Metadata } from 'next';
import Link from 'next/link';
import { Utensils, GlassWater, ShoppingBasket, Palette, ArrowRight, MapPin, ShoppingBag, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Beranda',
  description: 'BarudakGaul adalah marketplace untuk menemukan berbagai produk UMKM lokal Indonesia.',
};

const categories = [
  {
    number: '01',
    name: 'Makanan',
    slug: 'Makanan',
    description: 'Camilan dan makanan khas',
    icon: Utensils,
  },
  {
    number: '02',
    name: 'Minuman',
    slug: 'Minuman',
    description: 'Minuman pilihan dan segar',
    icon: GlassWater,
  },
  {
    number: '03',
    name: 'Kerajinan',
    slug: 'Kerajinan',
    description: 'Karya kreatif buatan lokal',
    icon: ShoppingBasket,
  },
  {
    number: '04',
    name: 'Produk Kreatif',
    slug: 'Produk Kreatif',
    description: 'Temukan produk unik lainnya',
    icon: Palette,
  },
];

const benefits = [
  {
    number: '01',
    title: 'Pilihan Produk Lokal',
    description: 'Temukan beragam produk dari pelaku UMKM dengan karakter dan keunggulan masing-masing.',
  },
  {
    number: '02',
    title: 'Mudah Dijelajahi',
    description: 'Cari produk yang kamu butuhkan melalui katalog dan kategori yang tersusun rapi.',
  },
  {
    number: '03',
    title: 'Dukung Usaha Sekitar',
    description: 'Setiap pilihan belanja menjadi bentuk dukungan bagi perkembangan usaha lokal.',
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#fffaf1] text-[#252522]">
      {/* HERO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-2 md:px-8 md:pb-28 md:pt-24">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#07533e]/10 bg-[#07533e]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#07533e] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#c83b0a]" />
            Marketplace Produk UMKM
          </span>

          <h1 className="mt-7 max-w-2xl font-serif text-5xl font-bold leading-[1.08] tracking-tight text-[#07533e] sm:text-6xl lg:text-7xl">Jajan di Tetangga Sendiri.</h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#62584b] md:text-lg">
            Temukan berbagai produk berkualitas dari pelaku UMKM lokal. Mulai dari makanan, minuman, kerajinan, hingga produk kreatif lainnya. Belanja lebih dekat, dukung usaha sekitar.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/katalog"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#c83b0a] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#c83b0a]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#a92f08] hover:shadow-xl active:scale-95"
            >
              Jelajahi Produk
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/tentang"
              className="inline-flex items-center justify-center rounded-full border border-[#07533e]/40 px-7 py-4 text-sm font-bold text-[#07533e] transition-all duration-300 hover:bg-[#07533e] hover:text-white active:scale-95"
            >
              Tentang Kami
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#e9dfcf] pt-6">
            <div>
              <p className="font-serif text-xl font-bold text-[#07533e]">Lokal</p>
              <p className="mt-1 text-xs text-[#8b806f]">Produk Indonesia</p>
            </div>

            <div className="h-9 w-px bg-[#e9dfcf]" />

            <div>
              <p className="font-serif text-xl font-bold text-[#07533e]">Praktis</p>
              <p className="mt-1 text-xs text-[#8b806f]">Belanja lebih mudah</p>
            </div>

            <div className="h-9 w-px bg-[#e9dfcf]" />

            <div>
              <p className="font-serif text-xl font-bold text-[#07533e]">Berkualitas</p>
              <p className="mt-1 text-xs text-[#8b806f]">Pilihan produk UMKM</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] border border-[#c83b0a]/30 sm:-right-5 sm:-top-5" />

          <div className="relative overflow-hidden rounded-[2rem] bg-[#e9dfcf]">
            <img
              src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1100&q=85"
              alt="Produk lokal pilihan"
              className="h-[350px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[470px] lg:h-[540px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102f25]/30 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-7 left-3 right-3 rounded-2xl bg-[#07533e] p-5 text-white shadow-xl sm:-left-8 sm:right-12 sm:p-6">
            <p className="font-serif text-2xl font-bold sm:text-3xl">Lokal & Berkualitas</p>
            <p className="mt-2 text-sm text-white/75">Dukung perkembangan UMKM Indonesia.</p>
          </div>
        </div>
      </section>

      {/* CATEGORY */}
      <section className="border-y border-[#e9dfcf] bg-white/60 px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c83b0a]">Jelajahi Pilihan</span>

              <h2 className="mt-3 font-serif text-3xl font-bold text-[#07533e] sm:text-4xl">Temukan yang Kamu Suka.</h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#8b806f]">Beragam kategori produk lokal tersedia untuk menemani kebutuhan dan aktivitas sehari-hari.</p>
            </div>

            <Link href="/katalog" className="inline-flex items-center gap-2 text-sm font-bold text-[#07533e] transition-colors hover:text-[#c83b0a]">
              Lihat semua produk
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.number}
                  href={`/katalog?kategori=${encodeURIComponent(category.slug)}`}
                  className="group relative overflow-hidden rounded-2xl border border-[#e9dfcf] bg-[#fffaf1] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#07533e]/40 hover:shadow-xl active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#07533e] focus-visible:ring-offset-2"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#07533e]/5 text-[#07533e] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#07533e] group-hover:text-white">
                      <Icon size={29} strokeWidth={1.5} aria-hidden="true" />
                    </div>

                    <span className="text-xs font-bold text-[#c83b0a]">{category.number}</span>
                  </div>

                  <h3 className="mt-7 font-serif text-xl font-bold text-[#07533e] transition-colors duration-300 group-hover:text-[#c83b0a]">{category.name}</h3>

                  <p className="mt-2 text-sm text-[#8b806f]">{category.description}</p>

                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-sm font-bold text-[#07533e] transition-colors group-hover:text-[#c83b0a]">Jelajahi</p>

                    <ArrowRight size={19} strokeWidth={1.7} className="text-[#07533e] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#c83b0a]" />
                  </div>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#c83b0a] transition-all duration-300 group-hover:w-full" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#07533e] px-5 py-20 text-white md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#e9b68c]">Tentang BarudakGaul</span>

            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Mendukung Usaha Lokal, Menghadirkan Pilihan Istimewa.</h2>

            <p className="mt-5 text-sm leading-8 text-white/70 sm:text-base">
              BarudakGaul hadir sebagai wadah untuk mempertemukan pelaku UMKM dengan masyarakat melalui platform marketplace yang mudah digunakan. Kami ingin membantu produk lokal lebih dikenal dan mudah dijangkau.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {benefits.map((benefit) => (
              <article key={benefit.number} className="border-t border-white/20 pt-6">
                <span className="font-serif text-3xl text-[#e9b68c]">{benefit.number}</span>

                <h3 className="mt-5 text-xl font-bold">{benefit.title}</h3>

                <p className="mt-3 text-sm leading-7 text-white/70">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#efe7d8] px-6 py-14 text-center sm:px-12 sm:py-20">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c83b0a]">Saatnya Mendukung Produk Lokal</span>

          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight text-[#07533e] sm:text-4xl lg:text-5xl">Ada Banyak Produk Lokal Menarik untuk Dijelajahi.</h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#62584b] sm:text-base">Mulai perjalanan belanjamu dan temukan berbagai produk dari pelaku UMKM di katalog BarudakGaul.</p>

          <Link href="/katalog" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#07533e] px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#063f30] active:scale-95">
            Lihat Semua Produk
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
