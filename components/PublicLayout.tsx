
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "Beranda", href: "/" },
  { label: "Katalog", href: "/katalog" },
  { label: "Tentang", href: "/tentang" },
];

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isPublicPage =
    pathname === "/" ||
    pathname === "/katalog" ||
    pathname.startsWith("/katalog/") ||
    pathname === "/tentang" ||
    pathname.startsWith("/produk/");

  if (!isPublicPage) {
    return <>{children}</>;
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#07533e]/10 bg-[#fffaf1]/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            href="/"
            className="font-serif text-2xl font-bold tracking-tight text-[#07533e]"
            onClick={() => setMenuOpen(false)}
          >
            BarudakGaul<span className="text-[#c83b0a]">.</span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            {navigation.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-[#c83b0a]"
                      : "text-[#45423a] hover:text-[#07533e]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:block">
            <Link
              href="/login"
              className="rounded-full bg-[#07533e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#063f30]"
            >
              Masuk / Daftar
            </Link>
          </div>

          <button
            type="button"
            aria-label="Buka menu navigasi"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-[#07533e]/20 px-3 py-2 text-[#07533e] md:hidden"
          >
            {menuOpen ? "Tutup" : "Menu"}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#07533e]/10 bg-[#fffaf1] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-[#45423a]"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-[#07533e] px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Masuk / Daftar
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#064c39] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-3 md:px-8">
          <div>
            <Link href="/" className="font-serif text-2xl font-bold">
              BarudakGaul.
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">
              Jajan di tetangga sendiri. Temukan berbagai produk lokal
              berkualitas dan dukung perkembangan UMKM Indonesia.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Jelajahi</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/75">
              <Link href="/" className="hover:text-white">
                Beranda
              </Link>
              <Link href="/katalog" className="hover:text-white">
                Katalog Produk
              </Link>
              <Link href="/tentang" className="hover:text-white">
                Tentang Kami
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Dukung UMKM Lokal</h3>
            <p className="mt-4 text-sm leading-7 text-white/75">
              Bersama BarudakGaul, mari mengenal dan mendukung karya pelaku
              usaha lokal Indonesia.
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 px-5 py-5 text-center text-xs text-white/65">
          © 2026 BarudakGaul. Tugas Besar Praktikum Web. Universitas Pasundan.
        </div>
      </footer>
    </>
  );
}
