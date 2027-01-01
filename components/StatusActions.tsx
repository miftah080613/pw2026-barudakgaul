'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { nextStatuses, STATUS_LABEL, type OrderStatus } from '@/lib/order-status';

export default function StatusActions({ orderId, status, isAdmin }: { orderId: string; status: string; isAdmin: boolean }) {
  const router = useRouter();

  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | null>(null);
  const [sending, setSending] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const [error, setError] = useState('');

  const busy = sending || refreshing;
  const options = nextStatuses(status, isAdmin);

  async function changeStatus() {
    if (!selectedStatus || busy) return;

    const target = selectedStatus;

    setSending(true);
    setError('');

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: target }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || 'Status pesanan gagal diperbarui.');
        return;
      }

      setSelectedStatus(null);

      startTransition(() => {
        router.refresh();
      });
    } catch {
      setError('Gagal terhubung ke server. Periksa koneksi internet.');
    } finally {
      setSending(false);
    }
  }

  if (options.length === 0) return null;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {options.map((to) => {
          const cancelled = to === 'CANCELLED';
          const isSelected = selectedStatus === to;

          return (
            <button
              key={to}
              type="button"
              disabled={busy}
              onClick={() => {
                setError('');
                setSelectedStatus(to);
              }}
              className={`
                inline-flex h-10 min-w-[88px] items-center justify-center
                gap-2 rounded-lg border px-3.5
                text-xs font-semibold transition-colors duration-150
                disabled:cursor-not-allowed disabled:opacity-60
                ${cancelled ? 'border-red-200 bg-white text-red-600 hover:bg-red-50' : 'border-[#07533e] bg-[#07533e] text-white hover:bg-[#064331]'}
              `}
            >
              {isSelected && busy && <span className="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent" />}
              <span>{STATUS_LABEL[to]}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="mt-2 w-full text-xs text-red-600">
          {error}
        </p>
      )}

      {selectedStatus && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 py-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy) {
              setSelectedStatus(null);
            }
          }}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="status-dialog-title" className="w-full max-w-sm rounded-xl border border-[#e9dfcf] bg-white p-5 shadow-xl">
            <h2 id="status-dialog-title" className="text-base font-semibold text-[#07533e]">
              Ubah status pesanan?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#716b60]">
              Status pesanan akan diubah menjadi <strong className="font-semibold text-[#07533e]">{STATUS_LABEL[selectedStatus]}</strong>. Lanjutkan perubahan ini?
            </p>

            {error && (
              <p role="alert" className="mt-3 text-xs text-red-600">
                {error}
              </p>
            )}

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setSelectedStatus(null);
                  setError('');
                }}
                className="h-10 rounded-lg border border-[#e5dfd4] px-4 text-sm font-medium text-[#62584b] hover:bg-[#faf8f3] disabled:opacity-50"
              >
                Batal
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={changeStatus}
                className="inline-flex h-10 min-w-[116px] items-center justify-center gap-2 rounded-lg bg-[#07533e] px-4 text-sm font-semibold text-white hover:bg-[#064331] disabled:opacity-60"
              >
                {busy && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-r-transparent" />}
                {busy ? 'Memproses...' : 'Ya, ubah status'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
