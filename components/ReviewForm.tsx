'use client';

import { useState } from 'react';

type ExistingReview = {
  rating: number;
  comment: string | null;
};

type ReviewFormProps = {
  orderId: string;
  productId: string;
  productName: string;
  existingReview?: ExistingReview | null;
};

export default function ReviewForm({ orderId, productId, productName, existingReview = null }: ReviewFormProps) {
  const [rating, setRating] = useState(existingReview?.rating ?? 5);
  const [comment, setComment] = useState(existingReview?.comment ?? '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(Boolean(existingReview));

  async function submitReview() {
    if (submitted || loading) return;

    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId,
          productId,
          rating,
          comment,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal mengirim ulasan.');
      }

      setSubmitted(true);
      setMessage('Terima kasih! Ulasan Anda berhasil dikirim.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Terjadi kesalahan. Silakan coba kembali.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-5 rounded-2xl border border-[#e9dfcf] bg-[#faf7ef] p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#07533e]">{submitted ? 'Ulasan Anda' : 'Bagikan pengalaman Anda'}</p>

          <p className="mt-1 text-xs leading-5 text-[#8b806f]">{submitted ? 'Terima kasih sudah memberikan penilaian untuk produk ini.' : `Bagaimana pengalaman Anda membeli ${productName}?`}</p>
        </div>

        {submitted && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
            <span>✓</span>
            Terkirim
          </span>
        )}
      </div>

      <div className="mt-5">
        <p className="text-xs font-semibold text-[#62584b]">{submitted ? 'Rating yang diberikan' : 'Berikan penilaian'}</p>

        <div className="mt-2 flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              disabled={submitted || loading}
              onClick={() => setRating(value)}
              aria-label={`Rating ${value} bintang`}
              aria-pressed={rating === value}
              className={`text-3xl transition ${value <= rating ? 'text-amber-500' : 'text-slate-300'} ${submitted || loading ? 'cursor-default' : 'hover:scale-110'}`}
            >
              ★
            </button>
          ))}

          <span className="ml-2 text-xs font-semibold text-[#8b806f]">{rating}/5</span>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor={`review-comment-${productId}`} className="text-xs font-semibold text-[#62584b]">
          Cerita pengalaman Anda
        </label>

        <textarea
          id={`review-comment-${productId}`}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          maxLength={1000}
          rows={4}
          placeholder="Ceritakan kualitas produk dan pengalaman berbelanja Anda..."
          disabled={submitted || loading}
          className="mt-2 w-full resize-y rounded-xl border border-[#e9dfcf] bg-white px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#07533e] disabled:bg-[#f4f1e9] disabled:text-[#746b5e]"
        />

        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="text-[11px] text-slate-400">{comment.length}/1000 karakter</span>

          {!submitted && <span className="text-[11px] text-[#8b806f]">Komentar bersifat opsional</span>}
        </div>
      </div>

      {message && (
        <div role="status" className={`mt-4 rounded-xl border px-4 py-3 text-xs font-medium leading-5 ${submitted ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
          {submitted ? '✓ ' : ''}
          {message}
        </div>
      )}

      {!submitted && (
        <div className="mt-4 flex flex-col gap-3 border-t border-[#e9dfcf] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] leading-5 text-[#8b806f]">Ulasan hanya dapat dikirim satu kali untuk setiap produk.</p>

          <button
            type="button"
            onClick={submitReview}
            disabled={loading}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#07533e] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#064331] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Mengirim ulasan...' : 'Kirim Ulasan'}
          </button>
        </div>
      )}
    </div>
  );
}
