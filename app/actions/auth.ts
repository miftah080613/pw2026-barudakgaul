"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { APIError } from "better-auth/api";
import { auth } from "@/lib/auth";

export type AuthState = { error: string; name: string; email: string } | null;

export async function register(_: AuthState, form: FormData): Promise<AuthState> {
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");

  if (!name || !email || password.length < 8) {
    return { error: "Isi semua data, password minimal 8 karakter.", name, email };
  }
  try {
    await auth.api.signUpEmail({ body: { name, email, password } });
  } catch (e) {
    if (e instanceof APIError) return { error: e.message, name, email };
    throw e;
  }
  redirect("/akun");
}

export async function login(_: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi.", name: "", email };
  }
  try {
    await auth.api.signInEmail({ body: { email, password } });
  } catch (e) {
    if (e instanceof APIError) return { error: "Email atau password salah.", name: "", email };
    throw e;
  }
  redirect("/akun");
}

export async function logout() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/login");
}