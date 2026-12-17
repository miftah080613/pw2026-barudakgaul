"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="p-10 text-stone-900">
      <p>Waduh, datanya gagal dimuat.</p>
      <button onClick={reset} className="mt-3 rounded-md bg-orange-700 px-4 py-2 text-white">
        Coba lagi
      </button>
    </div>
  );
}