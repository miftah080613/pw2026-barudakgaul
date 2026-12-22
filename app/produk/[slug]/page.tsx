import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Detail Produk",
  description:
    "Lihat informasi lengkap produk UMKM lokal di BarudakGaul.",
};

type Props = {
  params: Promise<{ slug: string }>;
};

async function DetailProdukContent({ params }: Props) {
  const { slug } = await params;

  const product = await prisma.products.findUnique({
    where: {
      slug,
      status: "ACTIVE",
    },
    include: {
      stores: true,
      product_categories: {
        include: {
          categories: true,
        },
      },
    },
  });

  if (!product) {
    notFound();
  }

  const price = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(product.price));

  return (
    <main className="min-h-screen bg-[#fffaf1] px-5 py-12 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/katalog"
          className="text-sm font-semibold text-[#07533e] hover:text-[#c83b0a]"
        >
          ← Kembali ke Katalog
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="flex min-h-[350px] items-center justify-center overflow-hidden rounded-3xl bg-[#f3ecdf]">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full max-h-[550px] w-full object-cover"
              />
            ) : (
              <div className="text-center">
                <span className="text-7xl">🛍️</span>
                <p className="mt-3 text-sm text-[#8b806f]">
                  Foto produk belum tersedia
                </p>
              </div>
            )}
          </div>

          <div className="py-3">
            <div className="flex flex-wrap gap-2">
              {product.product_categories.map((item) => (
                <span
                  key={item.categoryId}
                  className="rounded-full bg-[#07533e]/10 px-4 py-2 text-sm font-semibold text-[#07533e]"
                >
                  {item.categories.name}
                </span>
              ))}
            </div>

            <h1 className="mt-6 font-serif text-4xl font-bold text-[#07533e] md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-6 text-3xl font-bold text-[#c83b0a]">
              {price}
            </p>

            <div className="mt-8 border-y border-[#e9dfcf] py-5">
              <p className="text-sm text-[#8b806f]">Penjual</p>
              <p className="mt-1 font-semibold text-[#07533e]">
                {product.stores.name}
              </p>

              <p className="mt-5 text-sm text-[#8b806f]">
                Ketersediaan stok
              </p>
              <p className="mt-1 font-semibold text-[#252522]">
                {product.stock > 0
                  ? `${product.stock} produk tersedia`
                  : "Stok habis"}
              </p>
            </div>

            <h2 className="mt-8 text-lg font-bold text-[#07533e]">
              Deskripsi Produk
            </h2>

            <p className="mt-3 leading-8 text-[#62584b]">
              {product.description}
            </p>

            <Link
              href="/katalog"
              className="mt-8 inline-flex rounded-full bg-[#07533e] px-8 py-4 font-semibold text-white transition hover:bg-[#063f30]"
            >
              Jelajahi Produk Lainnya
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function DetailProduk({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fffaf1] px-5 py-20 text-center">
          <p className="font-semibold text-[#07533e]">
            Sedang memuat detail produk...
          </p>
        </main>
      }
    >
      <DetailProdukContent params={params} />
    </Suspense>
  );
}