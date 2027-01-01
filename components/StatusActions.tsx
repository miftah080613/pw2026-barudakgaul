"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { nextStatuses, STATUS_LABEL, type OrderStatus } from "@/lib/order-status";

export default function StatusActions({ orderId, status, isAdmin }: { orderId: string; status: string; isAdmin: boolean }) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const [error, setError] = useState("");

  async function change(to: OrderStatus) {
    if (!confirm(`Ubah status menjadi "${STATUS_LABEL[to]}"?`)) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: to }),
      });
      if (!res.ok) setError((await res.json()).error);
      startTransition(() => router.refresh());
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setSending(false);
    }
  }

  const options = nextStatuses(status, isAdmin);
  if (options.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {options.map((to) => (
        <button key={to} type="button" disabled={sending || refreshing} onClick={() => change(to)}
          className={`rounded-full px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 ${to === "CANCELLED" ? "bg-red-700" : "bg-[#07533e]"}`}>
          {isAdmin ? STATUS_LABEL[to] : to === "CANCELLED" ? "Batalkan pesanan" : "Pesanan diterima"}
        </button>
      ))}
      {error && <p role="alert" className="w-full text-sm text-red-700">{error}</p>}
    </div>
  );
}
