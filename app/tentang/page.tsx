
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali BarudakGaul, marketplace yang mendukung perkembangan UMKM lokal Indonesia.",
};

export default function TentangPage() {
  return (
    <main className="bg-[#fffaf1] text-[#252522]">

      {/* HERO */}
      <section className="bg-[#07533e] px-5 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#e9b68c]">
            Tentang BarudakGaul
          </span>

          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-bold leading-tight md:text-6xl">
            Mengenal Lebih Dekat Produk Lokal Indonesia.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            BarudakGaul hadir sebagai marketplace yang mempertemukan
            pelaku UMKM dengan masyarakat melalui pengalaman belanja
            yang mudah, praktis, dan nyaman.
          </p>
        </div>
      </section>

      {/* PROFIL */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8">
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c83b0a]">
            Siapa Kami?
          </span>

          <h2 className="mt-4 font-serif text-3xl font-bold text-[#07533e] md:text-4xl">
            Jajan di Tetangga Sendiri.
          </h2>

          <p className="mt-6 leading-8 text-[#62584b]">
            BarudakGaul merupakan platform marketplace yang
            dikembangkan untuk membantu masyarakat menemukan
            berbagai produk dari pelaku Usaha Mikro, Kecil,
            dan Menengah (UMKM).
          </p>

          <p className="mt-4 leading-8 text-[#62584b]">
            Melalui platform ini, pengunjung dapat menjelajahi
            berbagai pilihan produk lokal dalam satu tempat.
            Kami ingin menghadirkan ruang digital yang dapat
            memperkenalkan potensi usaha lokal kepada masyarakat
            secara lebih luas.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl bg-[#eee4d5]">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1000&q=85"
            alt="Aktivitas pelaku usaha dan pengembangan UMKM"
            className="h-[350px] w-full object-cover md:h-[450px]"
          />
        </div>
      </section>

      {/* VISI MISI */}
      <section className="bg-[#f1e9dc] px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c83b0a]">
              Arah dan Tujuan
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#07533e] md:text-4xl">
              Visi dan Misi Kami
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl bg-[#07533e] p-8 text-white">
              <span className="font-serif text-4xl text-[#e9b68c]">
                01
              </span>

              <h3 className="mt-6 font-serif text-2xl font-bold">
                Visi
              </h3>

              <p className="mt-5 leading-8 text-white/80">
                Menjadi platform marketplace yang memudahkan
                masyarakat dalam menemukan produk UMKM lokal
                serta mendukung pengenalan dan perkembangan
                usaha lokal melalui teknologi digital.
              </p>
            </div>

            <div className="rounded-3xl border border-[#07533e]/15 bg-[#fffaf1] p-8">
              <span className="font-serif text-4xl text-[#c83b0a]">
                02
              </span>

              <h3 className="mt-6 font-serif text-2xl font-bold text-[#07533e]">
                Misi
              </h3>

              <ul className="mt-5 space-y-4 leading-7 text-[#62584b]">
                <li>
                  Membantu memperkenalkan berbagai produk UMKM
                  kepada masyarakat.
                </li>
                <li>
                  Menyediakan katalog produk yang mudah dijelajahi.
                </li>
                <li>
                  Mempermudah pencarian produk melalui fitur
                  pencarian dan filter.
                </li>
                <li>
                  Mendorong pemanfaatan teknologi digital
                  dalam pemasaran produk lokal.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* NILAI */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c83b0a]">
            Komitmen Kami
          </span>

          <h2 className="mt-4 font-serif text-3xl font-bold text-[#07533e] md:text-4xl">
            Mengapa BarudakGaul?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#62584b]">
            Kami ingin menjadikan produk lokal lebih mudah
            ditemukan dan dijelajahi oleh masyarakat.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Mendukung UMKM",
              description:
                "Memberikan ruang digital untuk memperkenalkan produk usaha lokal.",
            },
            {
              number: "02",
              title: "Mudah Diakses",
              description:
                "Menghadirkan pengalaman menjelajahi produk melalui satu platform.",
            },
            {
              number: "03",
              title: "Produk Beragam",
              description:
                "Memperkenalkan berbagai kategori produk lokal kepada masyarakat.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[#07533e]/10 p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="font-serif text-3xl font-bold text-[#c83b0a]">
                {item.number}
              </span>

              <h3 className="mt-5 text-xl font-bold text-[#07533e]">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-[#62584b]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#07533e] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Yuk, Jelajahi Produk Lokal Bersama Kami!
          </h2>

          <p className="mt-5 leading-8 text-white/75">
            Temukan berbagai produk menarik dari pelaku UMKM
            melalui katalog BarudakGaul.
          </p>

          <Link
            href="/katalog"
            className="mt-8 inline-flex rounded-full bg-[#c83b0a] px-8 py-4 font-semibold text-white transition hover:bg-[#a92f08]"
          >
            Jelajahi Katalog →
          </Link>
        </div>
      </section>

    </main>
  );
}
