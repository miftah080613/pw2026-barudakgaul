# Palugada - API (Bukti Uji Postman)

- Base URL lokal: `http://localhost:3000`
- Referensi merge: PR `#28` (`374e391`) ke `main`
- Catatan ekspor: fitur export `.json` tidak tersedia di Local mode Postman, sehingga bukti menggunakan screenshot hasil Runner.

## Bukti Screenshot
- `Screenshot 2026-12-22 022008.png` — Runner Products (6/6 lolos, termasuk 400 dan 404)
- `Screenshot 2026-12-22 022052.png` — Runner Stores & awal Categories
- `Screenshot 2026-12-22 022124.png` — Runner lanjutan Stores & Categories

## Endpoint
- Products: `GET /api/products`, `POST /api/products` (valid & invalid 400), `PATCH /api/products/:id`, `DELETE /api/products/:id` (valid & 404)
- Stores: `GET /api/stores`, `POST /api/stores`, `PATCH /api/stores/:id`, `DELETE /api/stores/:id`
- Categories: `GET /api/categories`, `POST /api/categories`, `PATCH /api/categories/:id`, `DELETE /api/categories/:id`