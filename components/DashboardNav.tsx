"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function DashboardNav() {
  const pathname = usePathname();

  const items = [
    { href: "/dashboard", label: "Dashboard" },
  ];

  return (
    <nav className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-semibold text-neutral-100">
            Catalog Admin
          </Link>
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2.5 py-1 text-sm transition ${
                  active
                    ? "bg-neutral-100 text-neutral-950 font-medium"
                    : "text-neutral-400 hover:text-neutral-100"
                }`}
              >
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