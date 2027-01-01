# BARUDAK GAUL

## TUBES PW KELOMPOK BG

Repository ini digunakan untuk menyimpan source code, dokumentasi, dan hasil pengerjaan proyek kelompok PALUGADA.

## Team Members

| No | Nama |Npm | Role |
|---|---|---|
| 1 | Miftah | Project Coordinator |
| 2 | Zildan Majid Aminuddin |243040065 |Team Member |
| 3 | Salman | Team Member |
| 4 | Reza | Team Member |

## Project Description

# BarudakGaul

Marketplace UMKM: tempat belanja produk usaha kecil di sekitar kita.

- Tim : Barudak Gaul
- Live : https://pw2026-barudakgaul.vercel.app
- Mentor : Kang Candra Kirana

## Anggota & pembagian fitur

| Nama | NPM | Peran | Fitur yang dipegang |
|---|---|---|---|
| Miftah | (243040082) | Ketua | Autentikasi, role, proteksi, dashboard, deploy |
| Zildan Majid Aminuddin| (243040065) | Anggota | Beranda, katalog, detail, search dan filter |
| Salman | (2430400) | Anggota | CRUD toko, produk, kategori, REST API produk |
| Reza | (243040076) | Anggota | Keranjang, checkout, pesanan, API Wilayah |

## Project Structure

```text
tubespw_kelompokBG/
├── README.md
├── docs/
│   ├── deskripsi_proyek.md
│   └── pembagian_tugas.md
├── src/
│   ├── frontend/
│   ├── backend/
│   └── database/
├── anggota/
│   ├── zildan/
│   ├── salman/
│   ├── reza/
│   └── miftah/
├── assets/
│   └── images/
└── laporan/
```

## Project Progress

- [x] Perencanaan proyek
- [x] Pembuatan desain UI/UX
- [x] Pengembangan frontend
- [x] Pengembangan backend
- [x] Integrasi database
- [x] Testing aplikasi
- [x] Penyusunan laporan
- [ ] Finalisasi proyek

## Akun demo

- Admin : admin@demo.id / (12345678)

## Cara menjalankan di lokal

1. npm install
2. Salin .env.example menjadi .env lalu isi
3. npx prisma migrate dev
4. npx prisma generate
5. npm run dev

## Technologies Used

Project Marketplace UMKM PALUGADA menggunakan teknologi berikut:

**Frontend**
- Next.js
- React
- TypeScript
- HTML
- CSS

**Backend**
- Next.js API Routes
- Prisma ORM
- Better Auth

**Database**
- PostgreSQL

**API Testing**
- Postman

**Deployment**
- Vercel

**Version Control & Collaboration**
- Git
- GitHub

Setiap anggota kelompok berkontribusi dalam pengembangan proyek dan mengunggah hasil pekerjaannya ke repository GitHub.

## AI Log

| Tanggal | Anggota | Tool | Untuk apa | File / fitur |
|---|---|---|---|---|
| 2027-01-02 | Zildan | ChatGPT | Membantu pengembangan, validasi, dan pemeriksaan keamanan REST API marketplace PALUGADA | `app/api/cart`, `app/api/categories`, `app/api/orders`, `app/api/products`, `app/api/reviews`, `app/api/stores` |

## Repository

GitHub: https://github.com/miftah080613/pw2026-barudakgaul

---

Developed by Kelompok BG