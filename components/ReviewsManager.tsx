'use client';

import { useCallback, useEffect, useState } from 'react';

type Review = {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  products: {
    id: string;
    name: string;
    slug: string;
  };
  user: {
    id: string;
    name: string | null;
  };
};

export function ReviewsManager() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/reviews', {
        cache: 'no-store',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Gagal mengambil ulasan.');
      }

      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengambil ulasan.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  function startEdit(review: Review) {
    setEditingId(review.id);
    setRating(review.rating);
    setComment(review.comment ?? '');
    setNotice('');
    setError('');
  }

  function cancelEdit() {
    setEditingId(null);
    setRating(5);
    setComment('');
  }

  async function saveReview(id: string) {
    setSaving(true);
    setNotice('');
    setError('');

    try {
      const response = await fetch(`/api/reviews/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rating, comment }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Gagal memperbarui ulasan.');
      }

      setReviews((current) => current.map((review) => (review.id === id ? data : review)));

      setEditingId(null);
      setNotice('Ulasan berhasil diperbarui.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan ulasan.');
    } finally {
      setSaving(false);
    }
  }

  async function deleteReview(id: string) {
    const confirmed = window.confirm('Apakah Anda yakin ingin menghapus ulasan ini? Tindakan ini tidak dapat dibatalkan.');

    if (!confirmed) return;

    setDeletingId(id);
    setError('');
    setNotice('');

    try {
      const response = await fetch(`/api/reviews/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Gagal menghapus ulasan.');
      }

      setReviews((current) => current.filter((review) => review.id !== id));

      if (editingId === id) {
        cancelEdit();
      }

      setNotice('Ulasan berhasil dihapus.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat menghapus ulasan.');
    } finally {
      setDeletingId(null);
    }
  }

  const filteredReviews = reviews.filter((review) => {
    const keyword = search.toLowerCase();

    return review.products.name.toLowerCase().includes(keyword) || (review.user.name ?? 'Pengguna').toLowerCase().includes(keyword) || (review.comment ?? '').toLowerCase().includes(keyword);
  });

  const averageRating = reviews.length > 0 ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length : 0;

  return (
    <section className="overflow-hidden rounded-[24px] border border-[#e9dfcf] bg-white shadow-sm">
      <div className="border-b border-[#eee7db] bg-[#fffdf9] px-5 py-6 sm:px-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c07850]">CUSTOMER FEEDBACK</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#07533e]">Pengelolaan Ulasan</h2>
            <p className="mt-2 text-sm text-[#8b806f]">Pantau, perbarui, dan kelola ulasan pelanggan PALUGADA.</p>
          </div>

          <button
            type="button"
            onClick={() => void loadReviews()}
            disabled={loading}
            className="rounded-xl border border-[#e9dfcf] bg-white px-4 py-2.5 text-xs font-semibold text-[#07533e] transition hover:bg-[#faf7ef] disabled:opacity-50"
          >
            {loading ? 'Memuat...' : 'Muat ulang'}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#e9dfcf] bg-white p-4">
            <p className="text-xs text-[#8b806f]">Total ulasan</p>
            <p className="mt-2 text-2xl font-bold text-[#07533e]">{reviews.length}</p>
          </div>

          <div className="rounded-2xl border border-[#e9dfcf] bg-white p-4">
            <p className="text-xs text-[#8b806f]">Rata-rata rating</p>
            <p className="mt-2 text-2xl font-bold text-[#07533e]">
              {averageRating.toFixed(1)}
              <span className="ml-2 text-base text-amber-500">★</span>
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <div className="mb-5">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama produk, pelanggan, atau komentar..."
            className="w-full rounded-xl border border-[#e9dfcf] bg-[#fffdf9] px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#07533e]"
          />
        </div>

        {notice && <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</div>}

        {error && <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

        {loading ? (
          <div className="py-12 text-center text-sm text-[#8b806f]">Memuat data ulasan...</div>
        ) : filteredReviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#e9dfcf] bg-[#fffdf9] px-5 py-12 text-center">
            <p className="font-semibold text-[#07533e]">{search ? 'Ulasan tidak ditemukan' : 'Belum ada ulasan'}</p>
            <p className="mt-2 text-xs text-[#8b806f]">{search ? 'Coba gunakan kata kunci pencarian lainnya.' : 'Ulasan pelanggan akan muncul di bagian ini.'}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <article key={review.id} className="rounded-2xl border border-[#e9dfcf] bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-bold text-[#07533e]">{review.products.name}</h3>
                    <p className="mt-1 text-xs text-[#8b806f]">Oleh {review.user.name || 'Pengguna'}</p>
                    <p className="mt-1 text-[11px] text-[#a49a8a]">
                      {new Date(review.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="flex gap-0.5 text-lg text-amber-500">
                    {Array.from({ length: 5 }, (_, index) => (
                      <span key={index}>{index < review.rating ? '★' : '☆'}</span>
                    ))}
                  </div>
                </div>

                {editingId === review.id ? (
                  <div className="mt-5 rounded-xl bg-[#faf7ef] p-4">
                    <p className="text-xs font-semibold text-[#62584b]">Ubah rating</p>

                    <div className="mt-2 flex gap-2">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button key={value} type="button" disabled={saving} onClick={() => setRating(value)} className={`text-2xl transition ${value <= rating ? 'text-amber-500' : 'text-slate-300'}`}>
                          ★
                        </button>
                      ))}
                    </div>

                    <textarea
                      value={comment}
                      onChange={(event) => setComment(event.target.value)}
                      maxLength={1000}
                      rows={3}
                      disabled={saving}
                      placeholder="Tulis komentar..."
                      className="mt-3 w-full rounded-xl border border-[#e9dfcf] bg-white px-3 py-3 text-sm outline-none focus:border-[#07533e] disabled:opacity-50"
                    />

                    <div className="mt-3 flex flex-wrap justify-end gap-2">
                      <button type="button" onClick={cancelEdit} disabled={saving} className="rounded-full border border-[#d9cebd] px-4 py-2 text-xs font-semibold text-[#746b5e] disabled:opacity-50">
                        Batal
                      </button>

                      <button type="button" onClick={() => void saveReview(review.id)} disabled={saving} className="rounded-full bg-[#07533e] px-5 py-2 text-xs font-bold text-white disabled:opacity-50">
                        {saving ? 'Menyimpan...' : 'Simpan perubahan'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#62584b]">{review.comment || 'Pelanggan tidak menambahkan komentar.'}</p>

                    <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-[#f0ebe3] pt-4">
                      <button type="button" onClick={() => startEdit(review)} className="rounded-full border border-[#e9dfcf] px-4 py-2 text-xs font-semibold text-[#07533e] transition hover:bg-[#faf7ef]">
                        Edit ulasan
                      </button>

                      <button
                        type="button"
                        onClick={() => void deleteReview(review.id)}
                        disabled={deletingId === review.id}
                        className="rounded-full border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
                      >
                        {deletingId === review.id ? 'Menghapus...' : 'Hapus'}
                      </button>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
