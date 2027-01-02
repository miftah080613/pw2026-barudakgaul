
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface AddToCartButtonProps {
  productId: string;
  stock: number;
  isAdmin?: boolean;
}

export default function AddToCartButton({
  productId,
  stock,
  isAdmin = false,
}: AddToCartButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function add() {
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: 1 }),
      });

      if (res.status === 401) {
        router.push('/login');
        return;
      }

      const data = await res.json();
      setMessage(res.ok ? 'Produk berhasil ditambahkan.' : data.error);
    } catch {
      setMessage('Gagal terhubung ke server.');
    } finally {
      setLoading(false);
    }
  }

  if (isAdmin) {
    return (
      <div className="mt-7 rounded-xl bg-[#f3f3eb] p-4 text-sm text-[#647263]">
        Akun admin tidak dapat melakukan pembelian produk.
      </div>
    );
  }

  return (
    <div className="mt-7">
      <button
        type="button"
        onClick={add}
        disabled={loading || stock < 1}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#07533e] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#063f30] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          'Menambahkan...'
        ) : stock < 1 ? (
          'Stok Habis'
        ) : (
          <>
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 3h2l2.2 11.5a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            Tambah ke Keranjang
          </>
        )}
      </button>

      {message && (
        <p role="status" className="mt-3 text-sm text-[#62584b]">
          {message}{' '}
          <Link
            href="/cart"
            className="font-semibold text-[#07533e] underline underline-offset-4"
          >
            Lihat keranjang
          </Link>
        </p>
      )}
    </div>
  );
}