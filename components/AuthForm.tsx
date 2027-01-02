
'use client';

import Link from 'next/link';
import { useState, useActionState } from 'react';
import { login, register } from '@/app/actions/auth';
import { authClient } from '@/lib/auth-client';

const input =
  'w-full rounded-xl border border-[#e2e6dc] bg-[#fafbf8] px-4 py-3.5 text-sm text-[#263b2e] outline-none transition placeholder:text-[#a0a99b] focus:border-[#477b5c] focus:ring-4 focus:ring-[#477b5c]/10';

export default function AuthForm({
  mode,
}: {
  mode: 'login' | 'register';
}) {
  const isRegister = mode === 'register';

  const [state, action, pending] = useActionState(
    isRegister ? register : login,
    null
  );

  const [googlePending, setGooglePending] = useState(false);
  const [googleError, setGoogleError] = useState('');

  async function handleGoogleLogin() {
    try {
      setGooglePending(true);
      setGoogleError('');

      await authClient.signIn.social({
        provider: 'google',
        callbackURL: '/',
      });
    } catch {
      setGoogleError('Login dengan Google gagal. Silakan coba lagi.');
      setGooglePending(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f8f7ef] text-[#263b2e] md:grid-cols-2">

      {/* PANEL IDENTITAS PALUGADA */}
      <section className="relative flex min-h-[400px] flex-col overflow-hidden bg-[#174b37] text-white md:min-h-screen">

        <div className="absolute -right-24 top-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-12 top-32 h-56 w-56 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5" />

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-12 p-8 md:p-12 lg:p-16">

          <Link href="/" className="inline-flex w-fit flex-col">
            <span className="font-serif text-2xl font-bold tracking-wide">
              PALUGADA<span className="text-[#c7d5b9]">.</span>
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#c7d5b9]">
              Pasar Lokal, Segala Ada
            </span>
          </Link>

          <div className="max-w-xl py-8">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-[#dce7d5]">
              Selamat datang di PALUGADA
            </span>

            <h2 className="mt-7 font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              {isRegister ? (
                <>
                  Mulai Cerita
                  <br />
                  Belanjamu di
                  <br />
                  <span className="text-[#c7d5b9]">PALUGADA.</span>
                </>
              ) : (
                <>
                  Temukan Cerita
                  <br />
                  di Setiap
                  <br />
                  <span className="text-[#c7d5b9]">Produk Lokal.</span>
                </>
              )}
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-white/75 md:text-base">
              Jelajahi berbagai produk pilihan dari pelaku UMKM lokal.
              Temukan produk menarik dan dukung perkembangan usaha
              masyarakat Indonesia.
            </p>

            <div className="mt-9 flex items-center gap-3">
              <span className="h-px w-12 bg-[#c7d5b9]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#c7d5b9]">
                Dukung Produk Lokal
              </span>
            </div>
          </div>

          <p className="hidden text-xs tracking-wide text-white/50 md:block">
            PALUGADA — Marketplace Produk UMKM Lokal
          </p>
        </div>
      </section>

      {/* PANEL FORM */}
      <section className="flex items-center justify-center px-6 py-14 md:px-10 lg:px-16">
        <form action={action} className="w-full max-w-md">

          <div className="mb-9">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a7951]">
              {isRegister ? 'Bergabung Bersama Kami' : 'Akun PALUGADA'}
            </span>

            <h1 className="mt-4 font-serif text-3xl font-bold text-[#174b37] md:text-4xl">
              {isRegister ? 'Buat Akun Baru' : 'Selamat Datang Kembali!'}
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#899286]">
              {isRegister
                ? 'Daftarkan dirimu dan mulai jelajahi berbagai produk lokal.'
                : 'Masuk ke akunmu untuk melanjutkan pengalaman belanja.'}
            </p>
          </div>

          {/* LOGIN GOOGLE - KHUSUS HALAMAN LOGIN */}
          {!isRegister && (
            <>
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={googlePending}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#e2e6dc] bg-white px-5 py-4 text-sm font-bold text-[#263b2e] transition hover:bg-[#f5f7f1] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <svg
                  viewBox="0 0 48 48"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 4)" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.17l7.28 5.65c4.25-3.92 7.49-9.7 7.49-17.29Z" />
                  <path fill="#FBBC05" d="M10.53 28.41c-.48-1.44-.75-2.98-.75-4.58s.27-3.14.75-4.58l-7.98-6.19C.92 16.27 0 19.93 0 23.83s.92 7.56 2.55 10.77l7.98-6.19Z" transform="translate(0 0.17)" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.78l-7.28-5.65c-2.02 1.36-4.61 2.16-8.63 2.16-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
                </svg>

                {googlePending
                  ? 'Menghubungkan ke Google...'
                  : 'Lanjutkan dengan Google'}
              </button>

              {googleError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {googleError}
                </div>
              )}

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-[#e6e5d9]" />
                <span className="text-xs text-[#a0a99b]">
                  ATAU MASUK DENGAN EMAIL
                </span>
                <div className="h-px flex-1 bg-[#e6e5d9]" />
              </div>
            </>
          )}

          {isRegister && (
            <label className="mb-5 block text-sm font-semibold text-[#263b2e]">
              Nama Lengkap
              <input
                name="name"
                type="text"
                autoComplete="name"
                defaultValue={state?.name}
                placeholder="Masukkan nama lengkap"
                className={`${input} mt-2 font-normal`}
                required
              />
            </label>
          )}

          <label className="mb-5 block text-sm font-semibold text-[#263b2e]">
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={state?.email}
              placeholder="nama@email.com"
              className={`${input} mt-2 font-normal`}
              required
            />
          </label>

          <label className="mb-5 block text-sm font-semibold text-[#263b2e]">
            Password
            <input
              name="password"
              type="password"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              minLength={isRegister ? 8 : undefined}
              placeholder={isRegister ? 'Minimal 8 karakter' : 'Masukkan password'}
              className={`${input} mt-2 font-normal`}
              required
            />
          </label>

          {state?.error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            >
              {state.error}
            </div>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 flex w-full items-center justify-center rounded-xl bg-[#174b37] px-5 py-4 text-sm font-bold text-white shadow-sm transition duration-200 hover:bg-[#103b2b] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending
              ? 'Mohon tunggu...'
              : isRegister
                ? 'Daftar Sekarang'
                : 'Masuk ke Akun'}
          </button>

          <p className="mt-7 text-center text-sm text-[#899286]">
            {isRegister ? 'Sudah punya akun? ' : 'Belum punya akun? '}

            <Link
              href={isRegister ? '/login' : '/register'}
              className="font-bold text-[#174b37] underline decoration-[#aabca4] underline-offset-4 transition hover:text-[#477b5c]"
            >
              {isRegister ? 'Masuk di sini' : 'Daftar sekarang'}
            </Link>
          </p>

          <div className="mt-10 border-t border-[#e6e5d9] pt-6 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-[#899286] transition hover:text-[#174b37]"
            >
              ← Kembali ke Beranda PALUGADA
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
