# PALUGADA — Pasar Lokal, Segala Ada

Marketplace UMKM yang menyediakan tempat bagi masyarakat untuk menemukan dan membeli berbagai produk lokal secara online. PALUGADA dikembangkan sebagai platform digital untuk mendukung pemasaran produk UMKM serta mempermudah proses transaksi antara penjual dan pembeli.

## Informasi Proyek

- **Nama Proyek:** PALUGADA
- **Nama Tim:** Kelompok Barudak Gaul
- **Mata Kuliah:** Praktikum Pemrograman Web
- **Live Website:** [https://pw2026-barudakgaul.vercel.app](https://pw2026-barudakgaul.vercel.app)
- **Repository:** [https://github.com/miftah080613/pw2026-barudakgaul](https://github.com/miftah080613/pw2026-barudakgaul)
- **Mentor:** Kang Candra Kirana

## Team Members

| No. | Nama | NPM | Peran |
|:---:|---|---|---|
| 1 | Miftah | 243040082 | Project Coordinator |
| 2 | Zildan | 243040065 | Team Member |
| 3 | Salman | 243040060 | Team Member |
| 4 | Reza | 243040076 | Team Member |

## Deskripsi Proyek

PALUGADA merupakan marketplace berbasis web yang berfokus pada pemasaran produk UMKM lokal. Platform ini menyediakan berbagai kategori produk, seperti makanan, minuman, kerajinan, dan produk kreatif lainnya.

Melalui PALUGADA, pengunjung dapat melihat katalog produk, mencari produk berdasarkan kata kunci, serta melihat informasi detail produk. Pengguna yang telah memiliki akun dapat melakukan transaksi melalui fitur keranjang belanja dan checkout.

Platform ini juga menyediakan dashboard admin untuk mengelola produk, kategori, toko, dan pesanan.

## Anggota dan Pembagian Fitur

| Nama | NPM | Peran | Fitur yang Dipegang |
|---|---|---|---|
| Miftah | 243040082 | Ketua | Autentikasi, manajemen role, proteksi halaman, dashboard admin, dan deployment |
| Zildan | 243040065 | Anggota | Halaman beranda, katalog produk, detail produk, pencarian dan filter, serta navigasi halaman publik |
| Salman | (Lengkapi NPM) | Anggota | CRUD toko, produk, kategori, dan REST API produk |
| Reza | 243040076 | Anggota | Keranjang belanja, checkout, pesanan, dan API wilayah |
## AI Log

Anggota: Miftah. Tool: Claude.

| No | Tanggal | Fitur / kegiatan | Bantuan AI | Hasil |
|----|---------|------------------|------------|-------|
| 1 | [isi] | Perencanaan proyek | Membaca ketentuan tugas, menyusun urutan kerja | Selesai |
| 2 | [isi] | Setup proyek dan database | Kode awal, panduan konfigurasi Next.js, Prisma, Supabase | Selesai |
| 3 | [isi] | Autentikasi dan role user | Kode dan konfigurasi Better Auth | Selesai (PR #22) |
| 4 | [isi] | Register, login, logout | Kode halaman dan logikanya | Selesai (PR #24) |
| 5 | [isi] | Desain halaman daftar, masuk, dan akun | Kode tampilan | Selesai |
| 6 | [isi] | Dashboard admin dan proteksi role | Kode ringkasan dan pembatasan akses admin | Selesai (PR #23) |
| 7 | [isi] | Menu dashboard, loading, dan error | Kode tampilan | Selesai (PR #25) |
| 8 | [isi] | Deploy ke Vercel | Panduan deploy dan pengaturan environment | Selesai, sudah online |
| 9 | [isi] | Git dan GitHub | Panduan branch, commit, PR, review, milestone | Dipakai selama proyek |
| 10 | [isi] | Penanganan error | Membaca pesan error instalasi, database, Git, build | Dipakai selama proyek |
| 11 | [isi] | Dokumentasi | Draf README, panduan tim, laporan | Draf, perlu dicek |
| 12 | [isi] | ERD database | Membuat diagram dari skema proyek | Selesai dibuat |

## Fitur Aplikasi

### 1. Fitur Pengunjung

- Melihat halaman beranda.
- Melihat katalog produk UMKM.
- Melihat detail produk.
- Melakukan pencarian produk.
- Menggunakan filter produk.
- Melihat informasi tentang PALUGADA.

### 2. Fitur Pengguna

- Registrasi dan login akun.
- Login menggunakan Google.
- Menambahkan produk ke keranjang.
- Mengelola keranjang belanja.
- Melakukan checkout.
- Melihat riwayat pesanan.
- Memberikan ulasan produk sesuai ketentuan aplikasi.

### 3. Fitur Admin

- Mengakses dashboard admin.
- Mengelola data produk.
- Mengelola kategori produk.
- Mengelola toko utama.
- Melihat dan mengelola pesanan.
- Memperbarui status pesanan.

## Struktur Folder

Struktur folder proyek PALUGADA menggunakan Next.js App Router.

```text
pw2026-barudakgaul/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── categories/
│   │   ├── orders/
│   │   ├── products/
│   │   ├── reviews/
│   │   ├── stores/
│   │   └── wilayah/
│   ├── dashboard/
│   ├── katalog/
│   ├── login/
│   ├── orders/
│   ├── produk/
│   ├── register/
│   ├── tentang/
│   ├── cart/
│   ├── checkout/
│   ├── layout.tsx
│   ├── page.tsx
│   └── not-found.tsx
├── components/
│   ├── AuthForm.tsx
│   ├── CartClient.tsx
│   ├── CheckoutForm.tsx
│   ├── DashboardNav.tsx
│   ├── KatalogClient.tsx
│   ├── ProductsManager.tsx
│   └── PublicLayout.tsx
├── docs/
├── lib/
│   ├── auth.ts
│   ├── prisma.ts
│   └── auth-client.ts
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── public/
│   └── products/
├── .env.example
├── prisma7.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
└── README.md
```

## Entity Relationship Diagram (ERD)

ERD menggambarkan hubungan antarentitas utama dalam database PALUGADA.

Entitas utama yang digunakan meliputi:

- User
- Toko
- Produk
- Kategori
- Pesanan
- Item Pesanan
- Ulasan
- Produk Kategori

## Technologies Used

### Frontend

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Lucide React

### Backend

- Next.js API Routes
- Prisma ORM
- Better Auth

### Database

- PostgreSQL
- Supabase

### API Testing

- Postman

### Deployment

- Vercel

### Version Control & Collaboration

- Git
- GitHub

## Cara Menjalankan Aplikasi di Lokal

### Persyaratan

- Node.js
- npm
- PostgreSQL atau database Supabase
- Git

### Langkah Instalasi

1. Clone repository:

```bash
git clone https://github.com/miftah080613/pw2026-barudakgaul.git
```

2. Masuk ke direktori proyek:

```bash
cd pw2026-barudakgaul
```

3. Install dependencies:

```bash
npm install
```

4. Buat file `.env` berdasarkan `.env.example`, kemudian lengkapi konfigurasi database dan autentikasi.

5. Generate Prisma Client:

```bash
npx prisma generate
```

6. Jalankan aplikasi:

```bash
npm run dev
```

7. Buka aplikasi melalui browser:

```text
http://localhost:3000
```

**Catatan:** Pastikan environment variable database dan Better Auth telah dikonfigurasi dengan benar sebelum menjalankan aplikasi.

## Akun Demo

Akun berikut digunakan untuk keperluan demonstrasi aplikasi.

- **Admin:** admin@demo.id
- **Password:** 12345678

Gunakan hanya untuk demonstrasi, bukan untuk akun pribadi atau produksi.

## Project Progress

- [x] Perencanaan proyek
- [x] Pembuatan desain UI/UX
- [x] Pengembangan frontend
- [x] Pengembangan backend
- [x] Integrasi database
- [x] Pengembangan autentikasi
- [x] Pengembangan fitur transaksi
- [x] Pengujian aplikasi
- [x] Penyusunan dokumentasi
- [ ] Finalisasi deployment dan dokumentasi proyek

## AI Log

Penggunaan AI dalam pengembangan proyek dicatat secara transparan sesuai ketentuan tugas.

## AI Log

Penggunaan AI dalam pengembangan proyek dicatat secara transparan sesuai ketentuan tugas

| No | Tanggal | Fitur / kegiatan | Bantuan AI | Hasil |
|----|---------|------------------|------------|-------|
| 1 | 15 Des 2026 | Perencanaan proyek | Membaca ketentuan tugas, menyusun urutan kerja | Selesai |
| 2 | 15 Des 2026 | Setup proyek dan database | Kode awal, panduan konfigurasi Next.js, Prisma, Supabase | Selesai |
| 3 | 15 Des 2026 | Autentikasi dan role user | Kode dan konfigurasi Better Auth | Selesai (PR #22) |
| 4 | 16 Des 2026 | Register, login, logout | Kode halaman dan logikanya | Selesai (PR #24) |
| 5 | 16 Des 2026 | Desain halaman daftar, masuk, dan akun | Kode tampilan | Selesai |
| 6 | 16 Des 2026 | Dashboard admin dan proteksi role | Kode ringkasan dan pembatasan akses admin | Selesai (PR #23) |
| 7 | 17 Des 2026 | Menu dashboard, loading, dan error | Kode tampilan | Selesai (PR #25) |
| 8 | 17 Des 2026 | Deploy ke Vercel | Panduan deploy dan pengaturan environment | Selesai, sudah online |
| 9 |17 Des 2026 | Git dan GitHub | Panduan branch, commit, PR, review, milestone | Dipakai selama proyek |
| 10 |18 Des 2026 | Penanganan error | Membaca pesan error instalasi, database, Git, build | Dipakai selama proyek |
| 11 | 19 Des 2026 | Dokumentasi | Draf README, panduan tim, laporan | Draf, perlu dicek |
| 12 | 20 Des 2026 | ERD database | Membuat diagram dari skema proyek | Selesai dibuat |

| Tanggal | Anggota | Tool | Untuk Apa | Fitur |
|:---:|---|---|---|---|
| 20-12-2026 | Zildan | ChatGPT | Membantu implementasi awal halaman publik marketplace | Beranda, halaman tentang, katalog produk, dan detail produk |
| 01-01-2027 | Zildan | ChatGPT | Membantu penyempurnaan tampilan dan pengalaman berbelanja | Beranda, katalog, pencarian dan filter, detail produk, navigasi, dan halaman 404 |
| 01-01-2027 | Zildan | ChatGPT | Membantu penyempurnaan dashboard dan pengelolaan data admin | Dashboard admin, manajemen produk, kategori, dan toko |
| 01-01-2027 | Zildan | ChatGPT | Membantu pengembangan validasi dan keamanan API | API keranjang, kategori, pesanan, produk, ulasan, dan toko |
## AI Log




## Aturan Tambahan

- Kode yang di-*commit* merupakan tanggung jawab anggota pemilik fitur, terlepas dari siapa yang menulis kode tersebut.
- File instruksi untuk AI Agent, seperti `AGENTS.md`, wajib ikut di-*commit* apabila digunakan.
- Setiap anggota harus memahami dan mampu menjelaskan kode pada fitur yang menjadi tanggung jawabnya.
- Penggunaan AI harus dicatat pada bagian AI Log.

---

**Developed by Kelompok Barudak Gaul**

**PALUGADA — Pasar Lokal, Segala Ada.**
