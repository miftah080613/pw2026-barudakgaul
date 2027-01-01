import Link from "next/link";

export default function PesananTidakAda() {
  return (
    <main className="px-5 py-20 text-center">
      <p className="font-semibold text-[#07533e]">Pesanan tidak ditemukan.</p>
      <Link href="/orders" className="mt-4 inline-block underline">Kembali ke riwayat</Link>
    </main>
  );
}
