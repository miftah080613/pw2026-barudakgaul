
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ShoppingBag,
  ShoppingCart,
  UserRound,
  X,
  Leaf,
  Store,
} from 'lucide-react';

import { logout } from '@/app/actions/auth';
import type { CurrentUser } from '@/lib/current-user';

const navigation = [
  { label: 'Beranda', href: '/' },
  { label: 'Katalog', href: '/katalog' },
  { label: 'Tentang', href: '/tentang' },
];

export default function PublicLayout({
  children,
  currentUser,
}: {
  children: React.ReactNode;
  currentUser: CurrentUser | null;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const isPublicPage =
    pathname === '/' ||
    pathname === '/katalog' ||
    pathname.startsWith('/katalog/') ||
    pathname === '/tentang' ||
    pathname.startsWith('/produk/');

  if (!isPublicPage) {
    return <>{children}</>;
  }

  const isAdmin = currentUser?.role === 'admin';

  const isActive = (href: string) =>
    pathname === href ||
    (href !== '/' && pathname.startsWith(href));

  const closeMenus = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#e5e8d9] bg-[#faf9f2]/95 backdrop-blur-xl">
        <nav className="mx-auto flex min-h-[82px] max-w-7xl items-center justify-between gap-5 px-5 lg:px-8">

          {/* BRAND */}
          <Link
            href="/"
            onClick={closeMenus}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e8eddb] text-[#07533e] transition group-hover:rotate-[-6deg]">
              <Store size={25} strokeWidth={1.8} />
            </div>

            <div>
              <span className="block font-serif text-[25px] font-bold leading-none tracking-tight text-[#073e2e]">
                PALUGADA<span className="text-[#a5ad61]">.</span>
              </span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.16em] text-[#7d826c]">
                Pasar Lokal, Segala Ada
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1 rounded-full border border-[#e7e5d8] bg-white/80 p-1.5 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive(item.href)
                    ? 'bg-[#07533e] text-white shadow-sm'
                    : 'text-[#5d6254] hover:bg-[#edf0e3] hover:text-[#07533e]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* DESKTOP ACCOUNT */}
          <div className="hidden items-center gap-2 md:flex">
            {currentUser ? (
              <>
                {isAdmin ? (
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#07533e] transition hover:bg-[#e8eddb]"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard Admin
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/cart"
                      aria-label="Keranjang belanja"
                      className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:bg-[#e8eddb] ${
                        isActive('/cart')
                          ? 'bg-[#e8eddb] text-[#07533e]'
                          : 'text-[#07533e]'
                      }`}
                    >
                      <ShoppingCart size={19} />
                      Keranjang
                    </Link>

                    <Link
                      href="/orders"
                      className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#07533e] transition hover:bg-[#e8eddb]"
                    >
                      <Package size={18} />
                      Pesanan
                    </Link>
                  </>
                )}

                {/* ACCOUNT DROPDOWN */}
                <div className="relative ml-2">
                  <button
                    type="button"
                    onClick={() => setAccountOpen(!accountOpen)}
                    aria-expanded={accountOpen}
                    aria-label="Menu akun"
                    className="flex max-w-[190px] items-center gap-2 rounded-full bg-[#07533e] px-3 py-2.5 text-white transition hover:bg-[#06442f]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15">
                      <UserRound size={16} />
                    </span>

                    <span className="truncate text-sm font-semibold">
                      {currentUser.name}
                    </span>

                    <ChevronDown
                      size={15}
                      className={`shrink-0 transition-transform ${
                        accountOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {accountOpen && (
                    <>
                      <button
                        type="button"
                        aria-label="Tutup menu akun"
                        className="fixed inset-0 z-40 cursor-default"
                        onClick={() => setAccountOpen(false)}
                      />

                      <div className="absolute right-0 top-full z-50 mt-3 w-56 rounded-2xl border border-[#e5e8d9] bg-[#faf9f2] p-2 shadow-xl">
                        <div className="border-b border-[#e5e8d9] px-3 py-3">
                          <p className="truncate text-sm font-bold text-[#07533e]">
                            {currentUser.name}
                          </p>
                          <p className="mt-1 text-xs text-[#858777]">
                            {isAdmin ? 'Administrator' : 'Akun pengguna'}
                          </p>
                        </div>

                        <Link
                          href={isAdmin ? '/dashboard' : '/akun'}
                          onClick={closeMenus}
                          className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#45483d] transition hover:bg-[#e8eddb] hover:text-[#07533e]"
                        >
                          {isAdmin ? (
                            <LayoutDashboard size={17} />
                          ) : (
                            <UserRound size={17} />
                          )}
                          {isAdmin ? 'Dashboard Admin' : 'Profil Saya'}
                        </Link>

                        {!isAdmin && (
                          <Link
                            href="/orders"
                            onClick={closeMenus}
                            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#45483d] transition hover:bg-[#e8eddb] hover:text-[#07533e]"
                          >
                            <ShoppingBag size={17} />
                            Riwayat Pesanan
                          </Link>
                        )}

                        <form action={logout}>
                          <button
                            type="submit"
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-[#bd4b32] transition hover:bg-[#bd4b32]/5"
                          >
                            <LogOut size={17} />
                            Keluar
                          </button>
                        </form>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-full bg-[#07533e] px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#06442f] hover:shadow-lg active:scale-95"
              >
                <UserRound size={17} />
                Masuk / Daftar
                <ArrowRight size={16} />
              </Link>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#07533e]/15 text-[#07533e] transition hover:bg-[#e8eddb] md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="border-t border-[#e5e8d9] bg-[#faf9f2] px-5 py-5 shadow-lg md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive(item.href)
                      ? 'bg-[#07533e] text-white'
                      : 'text-[#45483d] hover:bg-[#e8eddb]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="my-2 border-t border-[#e5e8d9]" />

              {currentUser ? (
                <>
                  {isAdmin ? (
                    <Link
                      href="/dashboard"
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#07533e] hover:bg-[#e8eddb]"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard Admin
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/cart"
                        onClick={closeMenus}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#07533e] hover:bg-[#e8eddb]"
                      >
                        <ShoppingCart size={18} />
                        Keranjang
                      </Link>

                      <Link
                        href="/orders"
                        onClick={closeMenus}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#07533e] hover:bg-[#e8eddb]"
                      >
                        <Package size={18} />
                        Pesanan Saya
                      </Link>
                    </>
                  )}

                  <Link
                    href={isAdmin ? '/dashboard' : '/akun'}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#07533e] hover:bg-[#e8eddb]"
                  >
                    <UserRound size={18} />
                    {currentUser.name}
                  </Link>

                  <form action={logout}>
                    <button
                      type="submit"
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#bd4b32] transition hover:bg-[#bd4b32]/5"
                    >
                      <LogOut size={18} />
                      Keluar
                    </button>
                  </form>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={closeMenus}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#07533e] px-5 py-3 text-center text-sm font-bold text-white"
                >
                  Masuk / Daftar
                  <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">{children}</main>

      {/* FOOTER */}
      <footer className="bg-[#073e2e] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">

          {/* BRAND FOOTER */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Store size={22} />
              </div>

              <div>
                <span className="block font-serif text-2xl font-bold">
                  PALUGADA.
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#d4ddbd]">
                  Pasar Lokal, Segala Ada
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Temukan berbagai produk lokal berkualitas dari pelaku UMKM
              Indonesia. Belanja lebih mudah sekaligus mendukung usaha lokal.
            </p>
          </div>

          {/* NAVIGATION FOOTER */}
          <div>
            <h3 className="font-serif text-lg font-bold">
              Jelajahi PALUGADA
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
              <Link href="/" className="transition hover:text-white">
                Beranda
              </Link>

              <Link href="/katalog" className="transition hover:text-white">
                Katalog Produk
              </Link>

              <Link href="/tentang" className="transition hover:text-white">
                Tentang Kami
              </Link>
            </div>
          </div>

          {/* FOOTER MESSAGE */}
          <div>
            <div className="flex items-center gap-2">
              <Leaf size={20} className="text-[#c1d09b]" />
              <h3 className="font-serif text-lg font-bold">
                Dukung UMKM Lokal
              </h3>
            </div>

            <p className="mt-5 text-sm leading-7 text-white/70">
              Setiap produk memiliki cerita. Mari mendukung kreativitas,
              kualitas, dan pertumbuhan usaha lokal Indonesia bersama PALUGADA.
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 px-5 py-5 text-center text-xs text-white/55">
          © 2027 PALUGADA. Pasar Lokal, Segala Ada.
        </div>
      </footer>
    </>
  );
}
