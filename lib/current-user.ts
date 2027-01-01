import { headers } from 'next/headers';
import { connection } from 'next/server';
import { auth } from '@/lib/auth';

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  // Tunggu request pengguna sebelum membaca header sesi.
  await connection();

  try {
    const requestHeaders = await headers();

    const session = await auth.api.getSession({
      headers: requestHeaders,
    });

    if (!session?.user) {
      return null;
    }

    return {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      role: session.user.role,
    };
  } catch (error) {
    console.error('Gagal mengambil sesi pengguna:', error);
    return null;
  }
}
