"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// ubah ready jadi true kalau halamannya sudah dibuat
const menu = [
  { href: "/dashboard", label: "Ringkasan", ready: true },
  { href: "/dashboard/produk", label: "Produk", ready: false },
  { href: "/dashboard/kategori", label: "Kategori", ready: false },
  { href: "/dashboard/toko", label: "Toko", ready: false },
  { href: "/dashboard/pesanan", label: "Pesanan", ready: false },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col">
      {menu.map((m) => {
        if (!m.ready) {
          return (
            <span key={m.href} className="whitespace-nowrap px-3 py-2 text-emerald-300/60">
              {m.label} (segera)
            </span>
          );
        }
        const active =
          m.href === "/dashboard" ? pathname === m.href : pathname.startsWith(m.href);
        return (
          <Link
            key={m.href}
            href={m.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-md px-3 py-2 ${
              active ? "bg-orange-700 font-semibold" : "hover:bg-emerald-800"
            }`}
          >
            {m.label}
          </Link>
        );
      })}
    </nav>
  );
}