
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import KatalogClient from '@/components/KatalogClient';

export const metadata: Metadata = {
  title: 'Katalog Produk | PALUGADA',
  description:
    'Jelajahi berbagai produk UMKM lokal Indonesia di PALUGADA, Pasar Lokal, Segala Ada.',
};

type Props = {
  searchParams: Promise<{ kategori?: string }>;
};

async function KatalogContent({ searchParams }: Props) {
  const params = await searchParams;

  const products = await prisma.products.findMany({
    where: { status: 'ACTIVE' },
    include: {
      stores: { select: { name: true } },
      product_categories: {
        include: { categories: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const productData = products.map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.price.toString(),
    stock: product.stock,
    imageUrl: product.imageUrl,
    storeName: product.stores.name,
    categories: product.product_categories.map(
      (item) => item.categories.name
    ),
  }));

  return (
    <KatalogClient
      products={productData}
      initialCategory={params.kategori ?? 'Semua'}
    />
  );
}

export default function KatalogPage({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#faf9f2] px-5 py-20 text-center">
          <p className="font-semibold text-[#07533e]">
            Sedang memuat produk PALUGADA...
          </p>
        </main>
      }
    >
      <KatalogContent searchParams={searchParams} />
    </Suspense>
  );
}
