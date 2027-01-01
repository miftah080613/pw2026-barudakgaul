
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Utensils,
  GlassWater,
  ShoppingBasket,
  Palette,
  ArrowRight,
  Leaf,
  ShieldCheck,
  Truck,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'PALUGADA | Pasar Lokal, Segala Ada',
  description:
    'Temukan produk UMKM lokal Indonesia di PALUGADA. Pasar Lokal, Segala Ada.',
};

const categories = [
  {
    number: '01',
    name: 'Makanan',
    slug: 'Makanan',
    description: 'Camilan dan makanan khas',
    image: '/products/keripik-tempe.jpg',
    icon: Utensils,
  },
  {
    number: '02',
    name: 'Minuman',
    slug: 'Minuman',
    description: 'Minuman pilihan dan segar',
    image: '/products/kopi-robusta.jpg',
    icon: GlassWater,
  },
  {
    number: '03',
    name: 'Kerajinan',
    slug: 'Kerajinan',
    description: 'Karya kreatif buatan lokal',
    image: '/products/tas-anyaman.jpg',
    icon: ShoppingBasket,
  },
  {
    number: '04',
    name: 'Produk Kreatif',
    slug: 'Produk Kreatif',
    description: 'Temukan produk unik lainnya',
    image: '/products/hiasan-bambu.jpg',
    icon: Palette,
  },
];

const benefits = [
  {
    number: '01',
    title: 'Produk Asli Lokal',
    description:
      'Temukan berbagai produk pilihan yang berasal dari kreativitas pelaku UMKM Indonesia.',
    icon: Leaf,
  },
  {
    number: '02',
    title: 'Belanja Mudah',
    description:
      'Jelajahi katalog, temukan produk favorit, dan nikmati pengalaman belanja yang praktis.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Dukung UMKM',
    description:
      'Setiap transaksi menjadi dukungan nyata bagi pertumbuhan usaha lokal Indonesia.',
    icon: HeartHandshake,
  },
  {
    number: '04',
    title: 'Pilihan Beragam',
    description:
      'Mulai dari makanan, minuman, kerajinan, hingga produk kreatif lainnya.',
    icon: Truck,
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#faf9f2] text-[#173b2d]">
      {/* HERO SECTION */}
      <section className="relative">
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#e4ead5] opacity-60 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#e8e9d6] opacity-60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-16 md:grid-cols-2 md:px-8 md:pb-32 md:pt-24">
          {/* HERO TEXT */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dce4cd] bg-[#edf0e3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#315d3e]">
              <Leaf size={15} />
              Marketplace UMKM Indonesia
            </span>

            <h1 className="mt-8 max-w-2xl font-serif text-5xl font-bold leading-[1.08] tracking-tight text-[#103d2c] sm:text-6xl lg:text-[68px]">
              Temukan Produk Lokal Berkualitas di{' '}
              <span className="text-[#879b50]">PALUGADA.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#666b5c] md:text-lg">
              Dari makanan khas, kerajinan tangan, hingga produk kreatif
              daerah. Dukung UMKM lokal, belanja mudah, aman, dan terpercaya.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/katalog"
                className="inline-flex items-center gap-3 rounded-full bg-[#07533e] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#07533e]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#063f30] hover:shadow-xl"
              >
                Jelajahi Katalog
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/tentang"
                className="inline-flex items-center gap-2 rounded-full border border-[#78916a] px-7 py-4 text-sm font-bold text-[#07533e] transition duration-300 hover:bg-[#e9eddf]"
              >
                Tentang Kami
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#e4e5d8] pt-7">
              <div>
                <p className="font-serif text-xl font-bold text-[#07533e]">
                  Lokal
                </p>
                <p className="mt-1 text-xs text-[#858777]">
                  Produk Indonesia
                </p>
              </div>

              <div className="h-9 w-px bg-[#e0e2d5]" />

              <div>
                <p className="font-serif text-xl font-bold text-[#07533e]">
                  Praktis
                </p>
                <p className="mt-1 text-xs text-[#858777]">
                  Belanja lebih mudah
                </p>
              </div>

              <div className="h-9 w-px bg-[#e0e2d5]" />

              <div>
                <p className="font-serif text-xl font-bold text-[#07533e]">
                  Beragam
                </p>
                <p className="mt-1 text-xs text-[#858777]">
                  Pilihan produk UMKM
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE COLLAGE */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-3 -top-3 h-full w-full rounded-[2.5rem] border border-[#a9b58a]/60 sm:-right-5 sm:-top-5" />

            {/* FOTO PRODUK */}
            <div className="relative grid h-[390px] grid-cols-[1.2fr_0.8fr] gap-3 sm:h-[490px]">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#e5e8d8]">
                <img
                  src="/products/batik-tulis.jpg"
                  alt="Batik tulis produk lokal Banyumas"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102f25]/50 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest">
                    Karya Lokal
                  </p>
                  <p className="mt-2 font-serif text-2xl font-bold">
                    Penuh Cerita.
                  </p>
                </div>
              </div>

              <div className="grid grid-rows-2 gap-3">
                <div className="relative overflow-hidden rounded-[1.7rem] bg-[#e5e8d8]">
                  <img
                    src="/products/getuk-goreng.jpg"
                    alt="Getuk Goreng Sokaraja"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                  <span className="absolute bottom-4 left-4 text-sm font-bold text-white">
                    Makanan
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-[1.7rem] bg-[#e5e8d8]">
                  <img
                    src="/products/kopi-robusta.jpg"
                    alt="Kopi Robusta lokal"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                  <span className="absolute bottom-4 left-4 text-sm font-bold text-white">
                    Minuman
                  </span>
                </div>
              </div>
            </div>

            {/* HERO BADGE - BERADA DI BAWAH FOTO */}
            <div className="relative mt-5 flex items-center gap-3 rounded-2xl bg-[#07533e] p-4 text-white shadow-xl">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Leaf size={21} />
              </div>

              <div>
                <p className="font-serif text-xl font-bold sm:text-2xl">
                  Lokal & Berkualitas
                </p>
                <p className="mt-1 text-xs text-white/75 sm:text-sm">
                  Dukung perkembangan UMKM Indonesia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFIT STRIP */}
      <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 md:px-8">
        <div className="grid gap-5 rounded-[1.8rem] border border-[#e8e8db] bg-white/90 p-6 shadow-[0_12px_40px_rgba(25,55,35,0.06)] sm:grid-cols-2 lg:grid-cols-4 lg:gap-3 lg:p-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.number}
                className="flex items-center gap-4 lg:border-r lg:border-[#e7e8dc] lg:px-4 last:lg:border-r-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#edf0e3] text-[#07533e]">
                  <Icon size={24} strokeWidth={1.7} />
                </div>

                <div>
                  <h3 className="font-serif text-base font-bold text-[#103d2c]">
                    {benefit.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[#7a7d70]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="px-5 py-24 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9a814e]">
                Jelajahi Pilihan
              </span>

              <h2 className="mt-3 font-serif text-3xl font-bold text-[#103d2c] sm:text-4xl lg:text-5xl">
                Temukan yang Kamu Suka.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#777a6e]">
                Beragam kategori produk lokal tersedia untuk menemani
                kebutuhan dan aktivitas sehari-hari.
              </p>
            </div>

            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#07533e] transition hover:text-[#9a814e]"
            >
              Lihat semua produk
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.number}
                  href={`/katalog?kategori=${encodeURIComponent(category.slug)}`}
                  className="group overflow-hidden rounded-[1.5rem] border border-[#e8e8db] bg-white transition duration-300 hover:-translate-y-2 hover:border-[#a5b58a] hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden bg-[#edf0e3]">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102f25]/45 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#07533e]">
                      {category.number}
                    </span>

                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#07533e]">
                      <Icon size={20} />
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-serif text-xl font-bold text-[#103d2c] transition group-hover:text-[#81964d]">
                      {category.name}
                    </h3>

                    <p className="mt-2 text-sm text-[#898a7d]">
                      {category.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#eeeee5] pt-4">
                      <span className="text-xs font-bold text-[#07533e]">
                        Jelajahi kategori
                      </span>

                      <ArrowRight
                        size={18}
                        className="text-[#07533e] transition group-hover:translate-x-2"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="relative overflow-hidden bg-[#103f2e] px-5 py-24 text-white md:px-8 md:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#c6d4a3]">
                <Sparkles size={15} />
                Cerita PALUGADA
              </span>

              <h2 className="mt-6 max-w-2xl font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Satu Tempat, Banyak Cerita Produk Lokal.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-white/75 sm:text-base">
                PALUGADA hadir sebagai wadah untuk mempertemukan pelaku
                UMKM dengan masyarakat melalui marketplace yang mudah
                digunakan. Kami ingin membantu produk lokal lebih dikenal,
                mudah dijangkau, dan memiliki kesempatan untuk berkembang.
              </p>

              <Link
                href="/tentang"
                className="mt-7 inline-flex items-center gap-3 rounded-full border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#103f2e]"
              >
                Kenali PALUGADA
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#e9eddd] px-6 py-16 text-center sm:px-12 sm:py-24">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#b9c59e]/60" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#b9c59e]/60" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8a794e]">
              <Leaf size={15} />
              Saatnya Mendukung Produk Lokal
            </span>

            <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl font-bold leading-tight text-[#103d2c] sm:text-4xl lg:text-5xl">
              Ada Banyak Produk Lokal Menarik untuk Dijelajahi.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#697262] sm:text-base">
              Mulai perjalanan belanjamu dan temukan berbagai produk
              unggulan dari pelaku UMKM Indonesia bersama PALUGADA.
            </p>

            <Link
              href="/katalog"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#07533e] px-8 py-4 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#063f30] hover:shadow-xl"
            >
              Mulai Belanja
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
