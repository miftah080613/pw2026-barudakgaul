
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tentang PALUGADA | Pasar Lokal, Segala Ada',
  description:
    'Kenali PALUGADA, marketplace yang mendukung perkembangan UMKM dan produk lokal Indonesia.',
};

const values = [
  {
    number: '01',
    title: 'Mendukung UMKM',
    description:
      'Memberikan ruang digital bagi pelaku usaha lokal untuk memperkenalkan produk mereka kepada masyarakat.',
  },
  {
    number: '02',
    title: 'Mudah Dijelajahi',
    description:
      'Menghadirkan pengalaman mencari dan menemukan produk lokal melalui satu platform.',
  },
  {
    number: '03',
    title: 'Pilihan Beragam',
    description:
      'Memperkenalkan berbagai kategori produk lokal agar masyarakat memiliki lebih banyak pilihan.',
  },
];

export default function TentangPage() {
  return (
    <main className="bg-[#f8f7ef] text-[#263b2e]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#174b37] px-5 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-white/5" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#c7d5b9]">
            Mengenal PALUGADA
          </span>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl font-bold leading-tight md:text-6xl">
            Pasar Lokal,
            <br />
            Segala Ada.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            PALUGADA hadir sebagai marketplace yang mempertemukan
            masyarakat dengan berbagai produk UMKM lokal melalui
            pengalaman belanja digital yang mudah, praktis, dan nyaman.
          </p>

          <div className="mt-9 flex items-center gap-3">
            <span className="h-px w-12 bg-[#c7d5b9]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#c7d5b9]">
              Mengangkat Potensi Produk Lokal
            </span>
          </div>
        </div>
      </section>

      {/* PROFIL */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="max-w-4xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7951]">
            Siapa Kami?
          </span>

          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#174b37] md:text-4xl">
            Lebih Dekat dengan Produk Lokal.
          </h2>

          <p className="mt-6 leading-8 text-[#647263]">
            PALUGADA merupakan platform marketplace yang dikembangkan
            untuk membantu masyarakat menemukan berbagai produk dari
            pelaku Usaha Mikro, Kecil, dan Menengah (UMKM).
          </p>

          <p className="mt-4 leading-8 text-[#647263]">
            Melalui platform ini, pengunjung dapat menjelajahi berbagai
            pilihan produk lokal dalam satu tempat. Kami ingin menghadirkan
            ruang digital yang dapat memperkenalkan potensi usaha lokal
            kepada masyarakat secara lebih luas.
          </p>

          <p className="mt-4 leading-8 text-[#647263]">
            Dengan semangat mendukung produk lokal, PALUGADA berupaya
            menjadi penghubung antara pelaku usaha dan masyarakat
            melalui pemanfaatan teknologi digital.
          </p>
        </div>
      </section>

      {/* VISI MISI */}
      <section className="bg-[#e9eee3] px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7951]">
              Arah dan Tujuan
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#174b37] md:text-4xl">
              Visi dan Misi Kami
            </h2>

            <p className="mt-4 leading-7 text-[#647263]">
              Menjadi bagian dari perkembangan ekosistem produk lokal
              melalui pemanfaatan teknologi digital.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* VISI */}
            <div className="rounded-3xl bg-[#174b37] p-8 text-white md:p-10">
              <span className="font-serif text-4xl text-[#c7d5b9]">
                01
              </span>

              <h3 className="mt-6 font-serif text-2xl font-bold">
                Visi
              </h3>

              <p className="mt-5 leading-8 text-white/80">
                Menjadi platform marketplace yang memudahkan masyarakat
                dalam menemukan produk UMKM lokal serta mendukung
                pengenalan dan perkembangan usaha lokal melalui
                teknologi digital.
              </p>
            </div>

            {/* MISI */}
            <div className="rounded-3xl border border-[#174b37]/10 bg-white p-8 md:p-10">
              <span className="font-serif text-4xl text-[#9a7951]">
                02
              </span>

              <h3 className="mt-6 font-serif text-2xl font-bold text-[#174b37]">
                Misi
              </h3>

              <ul className="mt-5 space-y-4 leading-7 text-[#647263]">
                <li className="flex gap-3">
                  <span className="font-bold text-[#477b5c]">✓</span>
                  Membantu memperkenalkan berbagai produk UMKM kepada masyarakat.
                </li>

                <li className="flex gap-3">
                  <span className="font-bold text-[#477b5c]">✓</span>
                  Menyediakan katalog produk yang mudah dijelajahi.
                </li>

                <li className="flex gap-3">
                  <span className="font-bold text-[#477b5c]">✓</span>
                  Mempermudah pencarian produk melalui fitur pencarian dan filter.
                </li>

                <li className="flex gap-3">
                  <span className="font-bold text-[#477b5c]">✓</span>
                  Mendorong pemanfaatan teknologi digital dalam pemasaran produk lokal.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NILAI PALUGADA */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7951]">
            Komitmen Kami
          </span>

          <h2 className="mt-4 font-serif text-3xl font-bold text-[#174b37] md:text-4xl">
            Mengapa PALUGADA?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#647263]">
            Kami ingin menjadikan produk lokal lebih mudah ditemukan,
            dikenal, dan dijelajahi oleh masyarakat.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[#e6e5d9] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="font-serif text-3xl font-bold text-[#9a7951]">
                {item.number}
              </span>

              <h3 className="mt-5 font-serif text-xl font-bold text-[#174b37]">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-[#647263]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#174b37] px-5 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#c7d5b9]">
            Jelajahi PALUGADA
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold leading-tight md:text-4xl">
            Temukan Produk Lokal Favoritmu!
          </h2>

          <p className="mt-5 leading-8 text-white/75">
            Jelajahi berbagai produk menarik dari pelaku UMKM
            melalui katalog PALUGADA.
          </p>

          <Link
            href="/katalog"
            className="mt-8 inline-flex rounded-full bg-[#e9eee3] px-8 py-4 font-semibold text-[#174b37] transition hover:bg-white"
          >
            Jelajahi Katalog →
          </Link>
        </div>
      </section>
    </main>
  );
}
