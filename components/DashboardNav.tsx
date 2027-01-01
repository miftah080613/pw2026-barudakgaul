'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function DashboardNav() {
  const pathname = usePathname();

  const items = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/dashboard/pesanan', label: 'Pesanan' },
  ];

  return (
    <nav className="mt-3 space-y-3">
      {/* Kembali ke marketplace */}
      <Link href="/" className="inline-flex w-full items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-medium text-white/90 transition hover:bg-white/20">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-7h6v7" />
        </svg>
        <span>Kembali ke Marketplace</span>
      </Link>

      {/* Menu dashboard */}
      <div className="rounded-lg bg-[#063f30] p-1.5">
        <div className="flex flex-col gap-1">
          {items.map((item) => {
            const active = item.href === '/dashboard' ? pathname === '/dashboard' : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link key={item.href} href={item.href} className={`rounded-md px-3 py-2 text-[13px] font-semibold transition ${active ? 'bg-[#fffaf1] text-[#07533e]' : 'text-white/85 hover:bg-white/10 hover:text-white'}`}>
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default DashboardNav;
