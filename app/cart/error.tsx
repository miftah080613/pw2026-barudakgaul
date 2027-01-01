"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="px-5 py-20 text-center">
      <p className="font-semibold text-red-700">Data gagal dimuat.</p>
      <button type="button" onClick={reset} className="mt-4 rounded-full bg-[#07533e] px-6 py-3 font-semibold text-white">Coba lagi</button>
    </div>
  );
}
