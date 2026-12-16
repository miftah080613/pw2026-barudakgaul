import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export const metadata = { title: "Akun", description: "Akun saya" };

async function Profil() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const { name, email, role } = session.user;

  return (
    <div className="w-full max-w-sm border-2 border-emerald-900 bg-white">
      <div className="h-4 bg-[repeating-linear-gradient(90deg,#ea7a2f_0_24px,#faf6ee_24px_48px)]" />
      <div className="p-6">
        <h1 className="font-serif text-3xl font-bold">Halo, {name}!</h1>
        <p className="mt-1 text-stone-600">{email}</p>
        <p className="mt-3 text-sm">
          Masuk sebagai <b>{role === "admin" ? "admin lapak" : "pembeli"}</b>
        </p>

        {role === "admin" && (
          <Link href="/dashboard" className="mt-5 block rounded-md bg-emerald-900 py-3 text-center font-semibold text-white">
            Buka dashboard
          </Link>
        )}

        <form action={logout}>
          <button className="mt-3 w-full rounded-md border border-orange-700 py-3 font-semibold text-orange-800">
            Keluar
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AkunPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf6ee] p-6 text-stone-900">
      <Suspense fallback={<p>Memuat...</p>}>
        <Profil />
      </Suspense>
    </main>
  );
}