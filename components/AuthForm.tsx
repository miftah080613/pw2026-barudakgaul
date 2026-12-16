"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, register } from "@/app/actions/auth";

const input =
  "w-full rounded-md border border-stone-400 bg-white px-3 py-2.5 text-stone-900 outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [state, action, pending] = useActionState(isRegister ? register : login, null);

  return (
    <main className="grid min-h-screen bg-[#faf6ee] text-stone-900 md:grid-cols-2">
      <section className="flex flex-col bg-emerald-900 text-[#faf6ee]">
        {/* garis-garis seperti tenda lapak */}
        <div className="h-5 bg-[repeating-linear-gradient(90deg,#ea7a2f_0_32px,#faf6ee_32px_64px)]" />
        <div className="flex flex-1 flex-col justify-between gap-8 p-8 md:p-12">
          <p className="font-serif text-2xl font-bold">BarudakGaul.</p>
          <div>
            <h2 className="font-serif text-3xl leading-tight md:text-5xl">
              Jajan di tetangga sendiri.
            </h2>
            <p className="mt-4 max-w-sm text-emerald-100">
              Keripik, sambal, sampai kerajinan tangan dari UMKM sekitar, dikumpulin di satu tempat.
            </p>
          </div>
          <p className="hidden text-sm text-emerald-200 md:block">
            Tugas besar Praktikum Web, Unpas
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center p-8">
        <form action={action} className="flex w-full max-w-sm flex-col gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold">
              {isRegister ? "Kenalan dulu, yuk" : "Eh, balik lagi!"}
            </h1>
            <p className="mt-1 text-stone-600">
              {isRegister ? "Bikin akun buat mulai belanja." : "Masuk buat lanjut belanja."}
            </p>
          </div>

          {isRegister && (
            <label className="text-sm font-semibold">
              Nama
              <input name="name" defaultValue={state?.name} className={`${input} mt-1 font-normal`} required />
            </label>
          )}
          <label className="text-sm font-semibold">
            Email
            <input name="email" type="email" defaultValue={state?.email} className={`${input} mt-1 font-normal`} required />
          </label>
          <label className="text-sm font-semibold">
            Password
            <input
              name="password"
              type="password"
              minLength={isRegister ? 8 : undefined}
              placeholder={isRegister ? "Minimal 8 karakter" : ""}
              className={`${input} mt-1 font-normal`}
              required
            />
          </label>

          {state?.error && (
            <p role="alert" className="border-l-4 border-red-600 bg-red-50 px-3 py-2 text-sm text-red-800">
              {state.error}
            </p>
          )}

          <button
            disabled={pending}
            className="rounded-md bg-orange-700 py-3 font-semibold text-white hover:bg-orange-800 disabled:opacity-60"
          >
            {pending ? "Sebentar..." : isRegister ? "Daftar" : "Masuk"}
          </button>

          <p className="text-sm text-stone-600">
            {isRegister ? "Udah punya akun? " : "Belum punya akun? "}
            <Link href={isRegister ? "/login" : "/register"} className="font-semibold text-emerald-900 underline">
              {isRegister ? "Masuk di sini" : "Daftar dulu"}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}