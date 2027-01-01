import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { auth } from "./auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// Untuk HALAMAN: belum login diarahkan ke /login.
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// Untuk API: belum login dibalas 401, bukan redirect.
export async function requireApiUser() {
  const session = await getSession();
  if (!session) throw new ApiError(401, "Silakan login terlebih dahulu");
  return session;
}

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    throw new ApiError(400, "Body harus berupa JSON");
  }
  return body as Record<string, unknown>;
}

// Satu pintu penanganan error. Detail internal hanya dicatat di server.
export function handle<C>(fn: (req: Request, ctx: C) => Promise<Response>) {
  return async (req: Request, ctx: C) => {
    try {
      return await fn(req, ctx);
    } catch (error) {
      if (error instanceof ApiError) {
        return NextResponse.json({ error: error.message }, { status: error.status });
      }
      // Error internal Next.js (mis. saat prerender) harus diteruskan.
      if (error && typeof error === "object" && "digest" in error) throw error;
      console.error(error);
      return NextResponse.json({ error: "Terjadi kesalahan pada server" }, { status: 500 });
    }
  };
}
