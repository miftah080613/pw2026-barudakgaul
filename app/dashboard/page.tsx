import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

export const metadata = { title: "Dashboard", description: "Ringkasan lapak" };

async function Ringkasan() {
  const session = await requireAdmin();
  const [total, terbaru] = await Promise.all([
    prisma.user.count(),
    prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  return (
    <>
      <h1 className="font-serif text-3xl font-bold">Halo, {session.user.name}</h1>
      <p className="mt-6 border-l-4 border-orange-700 bg-white p-4">
        {total} akun terdaftar
      </p>
      <h2 className="mt-6 font-semibold">Pendaftar terbaru</h2>
      <ul className="mt-2 divide-y divide-stone-300">
        {terbaru.map((u) => (
          <li key={u.id} className="py-2">{u.name} ({u.role})</li>
        ))}
      </ul>
    </>
  );
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#faf6ee] p-6 text-stone-900 md:p-10">
      <Suspense fallback={<p>Memuat...</p>}>
        <Ringkasan />
      </Suspense>
    </main>
  );
}