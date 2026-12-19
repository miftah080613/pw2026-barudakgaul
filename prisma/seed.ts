import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const categories = [
  { name: "Makanan", slug: "makanan" },
  { name: "Minuman", slug: "minuman" },
  { name: "Fashion", slug: "fashion" },
  { name: "Kerajinan", slug: "kerajinan" },
  { name: "Batik", slug: "batik" },
];

const products = [
  {
    name: "Keripik Tempe Original",
    slug: "keripik-tempe-original",
    description: "Keripik tempe renyah khas Banyumas.",
    price: 18000,
    stock: 50,
    imageUrl: "/products/keripik-tempe.jpg",
    category: "makanan",
  },
  {
    name: "Getuk Goreng Sokaraja",
    slug: "getuk-goreng-sokaraja",
    description: "Camilan tradisional khas Sokaraja.",
    price: 25000,
    stock: 35,
    imageUrl: "/products/getuk-goreng.jpg",
    category: "makanan",
  },
  {
    name: "Mendoan Kering",
    slug: "mendoan-kering",
    description: "Mendoan khas Banyumas dalam kemasan.",
    price: 20000,
    stock: 40,
    imageUrl: "/products/mendoan-kering.jpg",
    category: "makanan",
  },
  {
    name: "Kopi Robusta Lokal",
    slug: "kopi-robusta-lokal",
    description: "Kopi robusta pilihan dari petani lokal.",
    price: 35000,
    stock: 25,
    imageUrl: "/products/kopi-robusta.jpg",
    category: "minuman",
  },
  {
    name: "Sirup Jahe Tradisional",
    slug: "sirup-jahe-tradisional",
    description: "Minuman jahe tradisional siap seduh.",
    price: 22000,
    stock: 30,
    imageUrl: "/products/sirup-jahe.jpg",
    category: "minuman",
  },
  {
    name: "Batik Tulis Banyumas",
    slug: "batik-tulis-banyumas",
    description: "Kain batik tulis dengan motif khas Banyumas.",
    price: 250000,
    stock: 10,
    imageUrl: "/products/batik-tulis.jpg",
    category: "batik",
  },
  {
    name: "Kemeja Batik Modern",
    slug: "kemeja-batik-modern",
    description: "Kemeja batik untuk acara formal dan santai.",
    price: 175000,
    stock: 15,
    imageUrl: "/products/kemeja-batik.jpg",
    category: "fashion",
  },
  {
    name: "Tas Anyaman Bambu",
    slug: "tas-anyaman-bambu",
    description: "Tas kerajinan tangan berbahan bambu.",
    price: 85000,
    stock: 12,
    imageUrl: "/products/tas-anyaman.jpg",
    category: "kerajinan",
  },
  {
    name: "Dompet Kain Batik",
    slug: "dompet-kain-batik",
    description: "Dompet praktis dengan motif kain batik.",
    price: 45000,
    stock: 20,
    imageUrl: "/products/dompet-batik.jpg",
    category: "fashion",
  },
  {
    name: "Hiasan Dinding Bambu",
    slug: "hiasan-dinding-bambu",
    description: "Hiasan dinding hasil kerajinan UMKM.",
    price: 65000,
    stock: 18,
    imageUrl: "/products/hiasan-bambu.jpg",
    category: "kerajinan",
  },
];

async function main() {
  // Membuat pemilik toko khusus data demo.
  const owner = await prisma.user.upsert({
    where: { email: "seed-owner@barudakgaul.local" },
    update: {},
    create: {
      id: "seed-owner-barudakgaul",
      name: "Pemilik Toko Demo",
      email: "seed-owner@barudakgaul.local",
      role: "user",
    },
  });

  // Membuat toko demo.
  const store = await prisma.store.upsert({
    where: { slug: "umkm-barudakgaul" },
    update: {},
    create: {
      ownerId: owner.id,
      name: "UMKM BarudakGaul",
      slug: "umkm-barudakgaul",
      description: "Toko produk unggulan UMKM lokal.",
      address: "Banyumas, Jawa Tengah",
    },
  });

  // Membuat kategori.
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category,
    });
  }

  // Membuat atau memperbarui produk beserta foto dan relasi kategorinya.
  for (const item of products) {
    const product = await prisma.product.upsert({
      where: { slug: item.slug },
      update: {
        imageUrl: item.imageUrl,
      },
      create: {
        storeId: store.id,
        name: item.name,
        slug: item.slug,
        description: item.description,
        price: item.price,
        stock: item.stock,
        imageUrl: item.imageUrl,
        status: "ACTIVE",
      },
    });

    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: item.category },
    });

    await prisma.productCategory.upsert({
      where: {
        productId_categoryId: {
          productId: product.id,
          categoryId: category.id,
        },
      },
      update: {},
      create: {
        productId: product.id,
        categoryId: category.id,
      },
    });
  }

  console.log("Seed berhasil!");
  console.log(`Jumlah kategori: ${categories.length}`);
  console.log(`Jumlah produk: ${products.length}`);
  console.log("Image URL seluruh produk berhasil diperbarui.");
}

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
