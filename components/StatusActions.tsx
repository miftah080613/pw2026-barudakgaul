"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  nextStatuses,
  STATUS_LABEL,
  type OrderStatus,
} from "@/lib/order-status";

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

  const [sending, setSending] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const busy = sending || refreshing;

  async function change(to: OrderStatus) {
    if (busy) return;

    const confirmed = window.confirm(
      `Ubah status menjadi "${STATUS_LABEL[to]}"?`
    );

    if (!confirmed) return;

    setSending(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: to,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(
          data.error || "Status pesanan gagal diperbarui."
        );
        return;
      }

      setSuccess(
        `Status berhasil diubah menjadi ${STATUS_LABEL[to]}.`
      );

      startTransition(() => {
        router.refresh();
      });
    } catch {
      setError(
        "Gagal terhubung ke server. Periksa koneksi internet."
      );
    } finally {
      setSending(false);
    }
  }

  const options = nextStatuses(status, isAdmin);

  if (options.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {options.map((to) => {
        const cancelled = to === "CANCELLED";

        return (
          <button
            key={to}
            type="button"
            disabled={busy}
            onClick={() => change(to)}
            className={`
              inline-flex min-h-10 items-center justify-center gap-2
              rounded-full px-4 py-2 text-xs font-bold
              transition-all duration-200
              hover:-translate-y-0.5 hover:shadow-md
              active:scale-95
              disabled:cursor-not-allowed disabled:opacity-50
              ${
                cancelled
                  ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                  : "bg-[#07533e] text-white hover:bg-[#064331]"
              }
            `}
          >
            {busy && (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}

            {busy
              ? "Memproses..."
              : isAdmin
                ? STATUS_LABEL[to]
                : cancelled
                  ? "Batalkan pesanan"
                  : "Pesanan diterima"}
          </button>
        );
      })}

      {error && (
        <div
          role="alert"
          className="w-full animate-[noticeEnter_0.3s_ease-out] rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs leading-5 text-red-700"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="w-full animate-[noticeEnter_0.3s_ease-out] rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs leading-5 text-emerald-800"
        >
          {success}
        </div>
      )}
    </div>
  );
}
