'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, ChevronDown, LayoutDashboard, LogOut, Menu, Package, ShoppingBag, ShoppingCart, UserRound, X } from 'lucide-react';

import { logout } from '@/app/actions/auth';
import type { CurrentUser } from '@/lib/current-user';

const navigation = [
  { label: 'Beranda', href: '/' },
  { label: 'Katalog', href: '/katalog' },
  { label: 'Tentang', href: '/tentang' },
];

export default function PublicLayout({ children, currentUser }: { children: React.ReactNode; currentUser: CurrentUser | null }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const isPublicPage = pathname === '/' || pathname === '/katalog' || pathname.startsWith('/katalog/') || pathname === '/tentang' || pathname.startsWith('/produk/');

  if (!isPublicPage) {
    return <>{children}</>;
  }

  const isAdmin = currentUser?.role === 'admin';

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href));

  const closeMenus = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#07533e]/10 bg-[#fffaf1]/95 backdrop-blur-xl">
        <nav className="mx-auto flex min-h-[78px] max-w-7xl items-center justify-between gap-5 px-5 md:px-8">
          {/* BRAND */}
          <Link href="/" onClick={closeMenus} className="group shrink-0">
            <span className="font-serif text-[25px] font-bold tracking-tight text-[#07533e] transition-colors group-hover:text-[#c83b0a]">
              BarudakGaul<span className="text-[#c83b0a]">.</span>
            </span>
            <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#958977]">Local Marketplace</span>
          </Link>

          {/* MAIN NAVIGATION */}
          <div className="hidden items-center gap-1 rounded-full border border-[#e9dfcf] bg-white/60 p-1 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${isActive(item.href) ? 'bg-[#07533e] text-white shadow-sm' : 'text-[#62584b] hover:bg-[#07533e]/5 hover:text-[#07533e]'}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* DESKTOP ACCOUNT AREA */}
          <div className="hidden items-center gap-2 md:flex">
            {currentUser ? (
              <>
                {isAdmin ? (
                  <Link href="/dashboard" className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#07533e] transition hover:bg-[#07533e]/5">
                    <LayoutDashboard size={17} />
                    Dashboard Admin
                  </Link>
                ) : (
                  <>
                    <Link href="/cart" className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:bg-[#07533e]/5 ${isActive('/cart') ? 'bg-[#07533e]/10 text-[#07533e]' : 'text-[#07533e]'}`}>
                      <ShoppingCart size={18} />
                      Keranjang
                    </Link>

                    <Link href="/orders" className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:bg-[#07533e]/5 ${isActive('/orders') ? 'bg-[#07533e]/10 text-[#07533e]' : 'text-[#07533e]'}`}>
                      <Package size={18} />
                      Pesanan Saya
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

                    <span className="truncate text-sm font-semibold">{currentUser.name}</span>

                    <ChevronDown size={15} className={`shrink-0 transition-transform ${accountOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {accountOpen && (
                    <>
                      <button type="button" aria-label="Tutup menu akun" className="fixed inset-0 z-40 cursor-default" onClick={() => setAccountOpen(false)} />

                      <div className="absolute right-0 top-full z-50 mt-3 w-56 rounded-2xl border border-[#e9dfcf] bg-[#fffaf1] p-2 shadow-xl">
                        <div className="border-b border-[#e9dfcf] px-3 py-3">
                          <p className="truncate text-sm font-bold text-[#07533e]">{currentUser.name}</p>
                          <p className="mt-1 text-xs text-[#8b806f]">{isAdmin ? 'Administrator' : 'Akun pengguna'}</p>
                        </div>

                        <Link
                          href={isAdmin ? '/dashboard' : '/akun'}
                          onClick={closeMenus}
                          className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#45423a] transition hover:bg-[#07533e]/5 hover:text-[#07533e]"
                        >
                          {isAdmin ? <LayoutDashboard size={17} /> : <UserRound size={17} />}
                          {isAdmin ? 'Dashboard Admin' : 'Profil Saya'}
                        </Link>

                        {!isAdmin && (
                          <Link href="/orders" onClick={closeMenus} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#45423a] transition hover:bg-[#07533e]/5 hover:text-[#07533e]">
                            <ShoppingBag size={17} />
                            Riwayat Pesanan
                          </Link>
                        )}

                        <form action={logout}>
                          <button type="submit" className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-[#c83b0a] transition hover:bg-[#c83b0a]/5">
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
              <Link href="/login" className="flex items-center gap-2 rounded-full bg-[#07533e] px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#06442f] hover:shadow-lg active:scale-95">
                Masuk / Daftar
                <ArrowRight size={16} />
              </Link>
            )}
          </div>

          {/* MOBILE BUTTON */}
          <button
            type="button"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#07533e]/15 text-[#07533e] transition hover:bg-[#07533e]/5 md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="border-t border-[#e9dfcf] bg-[#fffaf1] px-5 py-5 shadow-lg md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenus} className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive(item.href) ? 'bg-[#07533e] text-white' : 'text-[#45423a] hover:bg-[#07533e]/5'}`}>
                  {item.label}
                </Link>
              ))}

              {currentUser && <div className="my-2 border-t border-[#e9dfcf]" />}

              {currentUser ? (
                <>
                  {isAdmin ? (
                    <Link href="/dashboard" onClick={closeMenus} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#07533e] hover:bg-[#07533e]/5">
                      <LayoutDashboard size={18} />
                      Dashboard Admin
                    </Link>
                  ) : (
                    <>
                      <Link href="/cart" onClick={closeMenus} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#07533e] hover:bg-[#07533e]/5">
                        <ShoppingCart size={18} />
                        Keranjang
                      </Link>

                      <Link href="/orders" onClick={closeMenus} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#07533e] hover:bg-[#07533e]/5">
                        <Package size={18} />
                        Pesanan Saya
                      </Link>
                    </>
                  )}

                  <Link href={isAdmin ? '/dashboard' : '/akun'} onClick={closeMenus} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#07533e] hover:bg-[#07533e]/5">
                    <UserRound size={18} />
                    {currentUser.name}
                  </Link>

                  <form action={logout}>
                    <button type="submit" className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#c83b0a] transition hover:bg-[#c83b0a]/5">
                      <LogOut size={18} />
                      Keluar
                    </button>
                  </form>
                </>
              ) : (
                <Link href="/login" onClick={closeMenus} className="mt-2 rounded-full bg-[#07533e] px-5 py-3 text-center text-sm font-bold text-white">
                  Masuk / Daftar
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* FOOTER */}
      <footer className="bg-[#064c39] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-3 md:px-8">
          <div>
            <Link href="/" className="font-serif text-2xl font-bold">
              BarudakGaul.
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">Jajan di tetangga sendiri. Temukan berbagai produk lokal berkualitas dan dukung perkembangan UMKM Indonesia.</p>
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
            <p className="mt-4 text-sm leading-7 text-white/75">Bersama BarudakGaul, mari mengenal dan mendukung karya pelaku usaha lokal Indonesia.</p>
          </div>
        </div>

        <div className="border-t border-white/15 px-5 py-5 text-center text-xs text-white/65">© 2026 BarudakGaul. Tugas Besar Praktikum Web. Universitas Pasundan.</div>
      </footer>
    </>
  );
}
