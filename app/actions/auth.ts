'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { APIError } from 'better-auth/api';
import { auth } from '@/lib/auth';

export type AuthState = {
  error: string;
  name: string;
  email: string;
} | null;

export async function register(_: AuthState, form: FormData): Promise<AuthState> {
  const name = String(form.get('name') ?? '').trim();
  const email = String(form.get('email') ?? '').trim();
  const password = String(form.get('password') ?? '');

  if (!name || !email || password.length < 8) {
    return {
      error: 'Isi semua data, password minimal 8 karakter.',
      name,
      email,
    };
  }

  try {
    await auth.api.signUpEmail({
      headers: await headers(),
      body: { name, email, password },
    });
  } catch (e) {
    if (e instanceof APIError) {
      return { error: e.message, name, email };
    }
    throw e;
  }

  redirect('/katalog');
}

export async function login(_: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get('email') ?? '').trim();
  const password = String(form.get('password') ?? '');

  if (!email || !password) {
    return {
      error: 'Email dan password wajib diisi.',
      name: '',
      email,
    };
  }

  const requestHeaders = await headers();

  try {
    await auth.api.signInEmail({
      headers: requestHeaders,
      body: { email, password },
    });
  } catch (e) {
    if (e instanceof APIError) {
      return {
        error: 'Email atau password salah.',
        name: '',
        email,
      };
    }
    throw e;
  }

  const session = await auth.api.getSession({
    headers: requestHeaders,
  });

  if (!session?.user) {
    redirect('/login');
  }

  if (session.user.role === 'admin') {
    redirect('/dashboard');
  }

  redirect('/katalog');
}

export async function logout() {
  await auth.api.signOut({ headers: await headers() });
  redirect('/login');
}
