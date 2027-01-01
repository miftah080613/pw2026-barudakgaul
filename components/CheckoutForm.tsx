'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Level, Wilayah } from '@/lib/wilayah';

const field =
  'mt-2 w-full rounded-xl border border-[#e9dfcf] bg-[#fffdf9] px-4 py-3 text-sm text-[#252522] outline-none transition placeholder:text-[#aaa08f] focus:border-[#07533e] focus:bg-white focus:ring-2 focus:ring-[#07533e]/10 disabled:cursor-not-allowed disabled:bg-[#f3f0e9] disabled:opacity-70';

function WilayahSelect(props: { label: string; name: string; level: Level; parent: string; value: string; onChange: (id: string) => void }) {
  const { label, name, level, parent, value, onChange } = props;

  const [result, setResult] = useState<{
    key: string;
    data: Wilayah[];
    failed: boolean;
  }>();

  const [attempt, setAttempt] = useState(0);
  const key = `${parent}-${attempt}`;

  useEffect(() => {
    if (!parent) return;

    let cancelled = false;

    fetch(`/api/wilayah/${level}?parent=${parent}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: Wilayah[]) => {
        if (!cancelled) {
          setResult({ key, data, failed: false });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResult({ key, data: [], failed: true });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [level, parent, key]);

  const loading = Boolean(parent) && result?.key !== key;
  const data = result?.key === key ? result.data : [];
  const failed = result?.key === key && result.failed;

  return (
    <label className="block text-sm font-semibold text-[#514b40]">
      {label}
      <select name={name} required value={value} onChange={(e) => onChange(e.target.value)} disabled={!parent || loading || data.length === 0} className={field}>
        <option value="">{loading ? 'Memuat data...' : `Pilih ${label.toLowerCase()}`}</option>
        {data.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>

      {failed && (
        <span className="mt-1 block text-xs font-normal text-red-700">
          Gagal memuat.{' '}
          <button type="button" className="font-semibold underline" onClick={() => setAttempt(attempt + 1)}>
            Coba lagi
          </button>
        </span>
      )}

      {parent && !loading && !failed && data.length === 0 && <span className="mt-1 block text-xs font-normal text-[#8b806f]">Data wilayah tidak tersedia.</span>}
    </label>
  );
}

export default function CheckoutForm({ provinces, subtotal }: { provinces: Wilayah[]; subtotal: number }) {
  const router = useRouter();
  const checkoutKey = useRef('');

  const [area, setArea] = useState({
    provinceId: '',
    regencyId: '',
    districtId: '',
    villageId: '',
  });

  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sending) return;

    checkoutKey.current ||= crypto.randomUUID();
    setSending(true);
    setError('');

    try {
      const values = Object.fromEntries(new FormData(event.currentTarget));

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          ...area,
          checkoutKey: checkoutKey.current,
          expectedSubtotal: subtotal,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || 'Pesanan gagal dibuat. Periksa kembali data.');
        setSending(false);
        return;
      }

      router.push(`/orders/${data.id}`);
      router.refresh();
    } catch {
      setError('Gagal terhubung ke server. Silakan coba kembali.');
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">
          {error}
        </div>
      )}

      {/* Informasi penerima */}
      <section className="rounded-[22px] border border-[#e9dfcf] bg-white p-5 sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#07533e]">Informasi Penerima</h2>
            <p className="mt-1 text-xs text-[#8b806f]">Siapa yang akan menerima pesanan?</p>
          </div>
        </div>

        <div className="space-y-5">
          <label className="block text-sm font-semibold text-[#514b40]">
            Nama penerima
            <input name="recipientName" required minLength={3} maxLength={100} placeholder="Masukkan nama lengkap" className={field} />
          </label>

          <label className="block text-sm font-semibold text-[#514b40]">
            Nomor HP
            <input name="phone" required type="tel" placeholder="081234567890" className={field} />
            <span className="mt-1 block text-xs font-normal text-[#8b806f]">Gunakan nomor HP yang aktif dan dapat dihubungi.</span>
          </label>
        </div>
      </section>

      {/* Lokasi pengiriman */}
      <section className="rounded-[22px] border border-[#e9dfcf] bg-white p-5 sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#07533e]">Lokasi Pengiriman</h2>
            <p className="mt-1 text-xs text-[#8b806f]">Pilih wilayah sesuai alamat tujuan.</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-[#514b40]">
            Provinsi
            <select
              name="provinceId"
              required
              value={area.provinceId}
              className={field}
              onChange={(e) =>
                setArea({
                  provinceId: e.target.value,
                  regencyId: '',
                  districtId: '',
                  villageId: '',
                })
              }
            >
              <option value="">Pilih provinsi</option>
              {provinces.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <WilayahSelect label="Kabupaten/Kota" name="regencyId" level="regencies" parent={area.provinceId} value={area.regencyId} onChange={(id) => setArea({ ...area, regencyId: id, districtId: '', villageId: '' })} />

          <WilayahSelect label="Kecamatan" name="districtId" level="districts" parent={area.regencyId} value={area.districtId} onChange={(id) => setArea({ ...area, districtId: id, villageId: '' })} />

          <WilayahSelect label="Kelurahan/Desa" name="villageId" level="villages" parent={area.districtId} value={area.villageId} onChange={(id) => setArea({ ...area, villageId: id })} />
        </div>

        <div className="mt-6 space-y-5">
          <label className="block text-sm font-semibold text-[#514b40]">
            Alamat lengkap
            <textarea name="addressDetail" required minLength={10} maxLength={300} rows={4} placeholder="Nama jalan, nomor rumah, RT/RW, patokan lokasi..." className={`${field} resize-y`} />
          </label>

          <label className="block text-sm font-semibold text-[#514b40]">
            Kode pos
            <input name="postalCode" required inputMode="numeric" pattern="\d{5}" maxLength={5} placeholder="Contoh: 40123" className={field} />
          </label>
        </div>
      </section>

      {/* Catatan pesanan */}
      <section className="rounded-[22px] border border-[#e9dfcf] bg-white p-5 sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3ecdf] text-[#07533e]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#07533e]">Catatan Pesanan</h2>
            <p className="mt-1 text-xs text-[#8b806f]">Tambahkan instruksi khusus jika diperlukan.</p>
          </div>
        </div>

        <label className="block text-sm font-semibold text-[#514b40]">
          Catatan (opsional)
          <input name="note" maxLength={300} placeholder="Contoh: Tolong hubungi sebelum mengirim." className={field} />
        </label>
      </section>

      <div className="rounded-2xl border border-[#e9dfcf] bg-[#f3ecdf] p-4">
        <p className="text-xs font-bold text-[#07533e]">Periksa kembali data pesananmu</p>
        <p className="mt-1 text-xs leading-5 text-[#8b806f]">Pastikan nama, nomor HP, dan alamat sudah benar sebelum membuat pesanan.</p>
      </div>

      <button
        type="submit"
        disabled={sending}
        className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#07533e] px-8 py-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(7,83,62,0.13)] transition hover:-translate-y-0.5 hover:bg-[#064331] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Memproses Pesanan...
          </>
        ) : (
          <>
            Buat Pesanan
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>
    </form>
  );
}
