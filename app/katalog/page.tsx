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
  const products = await prisma.products.findMany({
    where: {
      status: "ACTIVE",
    },
    include: {
      stores: {
        select: {
          name: true,
        },
      },
      product_categories: {
        include: {
          categories: true,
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
    storeName: product.stores.name,
    categories: product.product_categories.map(
      (item) => item.categories.name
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