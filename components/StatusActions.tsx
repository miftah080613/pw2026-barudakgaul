
'use client';

import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  nextStatuses,
  STATUS_LABEL,
  type OrderStatus,
} from '@/lib/order-status';

export default function StatusActions({
  orderId,
  status,
  isAdmin,
}: {
  orderId: string;
  status: string;
  isAdmin: boolean;
}) {
  const router = useRouter();

  const [currentStatus, setCurrentStatus] = useState(status);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | ''>('');
  const [sending, setSending] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const options = nextStatuses(currentStatus, isAdmin);
  const busy = sending || refreshing;

  const currentLabel =
    STATUS_LABEL[currentStatus as OrderStatus] ?? currentStatus;

  useEffect(() => {
    setCurrentStatus(status);
    setSelectedStatus('');
    setError('');
    setSuccess('');
  }, [status]);

  function openModal() {
    if (busy || options.length === 0) return;

    setSelectedStatus(options[0]);
    setError('');
    setSuccess('');
    setIsOpen(true);
  }

  function closeModal() {
    if (busy) return;

    setIsOpen(false);
    setSelectedStatus('');
    setError('');
  }

  async function confirmChange() {
    if (!selectedStatus || busy || !options.includes(selectedStatus)) return;

    const to = selectedStatus;
    setSending(true);
    setError('');

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: to }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || 'Status pesanan gagal diperbarui.');
        return;
      }

      const updatedStatus =
        typeof data.status === 'string' ? data.status : to;

      setCurrentStatus(updatedStatus);
      setIsOpen(false);
      setSelectedStatus('');

      setSuccess(
        `Status berhasil diubah menjadi ${
          STATUS_LABEL[updatedStatus as OrderStatus] ?? updatedStatus
        }.`
      );

      startTransition(() => router.refresh());
    } catch {
      setError('Gagal terhubung ke server. Periksa koneksi internet.');
    } finally {
      setSending(false);
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !busy) closeModal();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, busy]);

  if (!isAdmin || (options.length === 0 && !success && !error)) {
    return null;
  }

  return (
    <>
      <div className="flex min-w-0 flex-col items-start gap-2">
        {options.length > 0 && (
          <button
            type="button"
            onClick={openModal}
            disabled={busy}
            aria-label="Buka tindakan admin untuk mengubah status pesanan"
            className="
              group inline-flex min-h-11 items-center justify-center gap-2.5
              rounded-xl border border-[#b9d7c7]
              bg-[#edf6f0] px-4 py-2.5
              text-xs font-bold text-[#07533e]
              shadow-sm transition-all duration-200
              hover:border-[#07533e] hover:bg-[#07533e]
              hover:text-white hover:shadow-md
              active:scale-[0.98]
              disabled:cursor-not-allowed disabled:opacity-50
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#07533e] focus-visible:ring-offset-2
            "
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" />
            </svg>

            <span>Tindakan Admin</span>

            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        )}

        {success && (
          <p role="status" className="text-xs leading-5 text-emerald-700">
            âœ“ {success}
          </p>
        )}

        {error && (
          <p role="alert" className="text-xs leading-5 text-red-700">
            {error}
          </p>
        )}
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#17231f]/55 px-4 py-6 backdrop-blur-[3px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="status-dialog-title"
            className="my-auto w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#e9dfcf] bg-white shadow-2xl"
          >
            <div className="px-5 pb-5 pt-6 sm:px-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf3ed] text-[#07533e]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 8v4m0 4h.01" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </div>

              <div className="mt-4 text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">
                  Konfirmasi Admin
                </p>

                <h2
                  id="status-dialog-title"
                  className="mt-2 font-serif text-xl font-bold text-[#07533e]"
                >
                  Ubah Status Pesanan
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#81796e]">
                  Periksa status pesanan sebelum melakukan perubahan.
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-[#eee8dc] bg-[#faf8f2] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#81796e]">
                    Status saat ini
                  </span>
                  <span className="text-right text-xs font-semibold text-[#62584b]">
                    {currentLabel}
                  </span>
                </div>

                <div className="my-3 border-t border-dashed border-[#e5ddcf]" />

                <label
                  htmlFor={`status-${orderId}`}
                  className="mb-2 block text-xs font-semibold text-[#81796e]"
                >
                  Pilih status tujuan
                </label>

                <select
                  id={`status-${orderId}`}
                  value={selectedStatus}
                  onChange={(event) =>
                    setSelectedStatus(event.target.value as OrderStatus)
                  }
                  disabled={busy}
                  className="min-h-11 w-full rounded-xl border border-[#dedbd1] bg-white px-3 text-sm font-semibold text-[#07533e] outline-none focus:border-[#07533e] focus:ring-2 focus:ring-[#07533e]/10"
                >
                  {options.map((option) => (
                    <option key={option} value={option}>
                      {STATUS_LABEL[option]}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p role="alert" className="mt-3 text-xs leading-5 text-red-700">
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-[#eee8dc] bg-[#faf8f2] p-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={closeModal}
                disabled={busy}
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#dedbd1] bg-white px-5 text-xs font-semibold text-[#62584b] transition hover:bg-[#f4f0e7] disabled:opacity-50"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={confirmChange}
                disabled={busy || !selectedStatus}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#07533e] px-5 text-xs font-bold text-white transition hover:bg-[#064331] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy && (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                )}
                {busy ? 'Memproses...' : 'Ya, Ubah Status'}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
