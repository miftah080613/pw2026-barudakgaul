import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export const metadata = { title: "Akun", description: "Akun saya" };

async function Profil() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  return (
    <>
      <p>Halo, {session.user.name} ({session.user.role})</p>
      <form action={logout}>
        <button className="mt-3 rounded border px-4 py-2">Keluar</button>
      </form>
    </>
  );
}

export default function AkunPage() {
  return (
    <main className="p-6">
      <Suspense fallback={<p>Memuat...</p>}>
        <Profil />
      </Suspense>
    </main>
  );
}