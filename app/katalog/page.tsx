
import type { Metadata } from "next";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import KatalogClient from "@/components/KatalogClient";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description:
    "Jelajahi berbagai produk UMKM lokal di marketplace BarudakGaul.",
};

async function KatalogContent() {
  const products = await prisma.product.findMany({
    where: {
      status: "ACTIVE",
    },
    include: {
      store: {
        select: {
          name: true,
        },
      },
      categories: {
        include: {
          category: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const productData = products.map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.price.toString(),
    stock: product.stock,
    imageUrl: product.imageUrl,
    storeName: product.store.name,
    categories: product.categories.map(
      (item) => item.category.name
    ),
  }));

  return <KatalogClient products={productData} />;
}

export default function KatalogPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fffaf1] px-5 py-20 text-center">
          <p className="font-semibold text-[#07533e]">
            Sedang memuat produk...
          </p>
        </main>
      }
    >
      <KatalogContent />
    </Suspense>
  );
}
