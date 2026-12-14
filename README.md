# LokalKarya Kediri — UMKM Penjualan Produk Barang

Backend REST API untuk marketplace produk UMKM lokal Kediri, meliputi kategori batik, anyaman, kerajinan tangan, dan aksesoris.

## Struktur repositori saat ini

```text
UMKM_PenjualanProdukBarang/
├── .github/
├── .gitignore
├── README.md
└── backend/
    ├── .env.example
    ├── .gitignore
    ├── README.md
    ├── package.json
    ├── package-lock.json
    ├── docs/
    │   ├── API.md
    │   ├── DATABASE.md
    │   └── database.sql
    └── src/
        ├── config/
        │   └── database.js
        ├── migrate-sqlite-to-postgres.js
        └── server.js
```

Struktur di atas mengikuti folder dan file yang tersedia pada branch ini. Folder `frontend/`, `client/`, dan folder dokumentasi `docs/` di root belum tersedia pada repositori yang diperiksa. Dokumentasi proyek saat ini berada di `backend/docs/`.

## Teknologi backend

- Node.js 22.5 atau lebih baru
- Express 5
- PostgreSQL 14 atau lebih baru
- `pg` (node-postgres)
- bcryptjs dan JSON Web Token (JWT)

## Menjalankan backend

1. Pastikan Node.js dan PostgreSQL sudah terpasang.
2. Masuk ke folder backend dan pasang dependensi:

   ```bash
   cd backend
   npm install
   ```

3. Salin `.env.example` menjadi `.env`, lalu sesuaikan konfigurasi PostgreSQL dan kredensial aplikasi.
4. Buat database PostgreSQL, misalnya `localkarya`.
5. Jalankan skrip skema:

   ```bash
   psql -h localhost -U postgres -d localkarya -f docs/database.sql
   ```

6. Periksa koneksi database dan jalankan server:

   ```bash
   npm run db:check
   npm run dev
   ```

7. Periksa endpoint health di `http://localhost:3000/api/health`.

Aplikasi menggunakan `DATABASE_URL` jika variabel tersebut diisi. Jika tidak, aplikasi menggunakan konfigurasi `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, dan `DB_PASSWORD`.

## Dokumentasi

- [Panduan backend](backend/README.md)
- [Dokumentasi REST API](backend/docs/API.md)
- [Dokumentasi struktur database](backend/docs/DATABASE.md)
- [Skrip pembuatan database PostgreSQL](backend/docs/database.sql)

## Catatan migrasi SQLite

File `backend/src/migrate-sqlite-to-postgres.js` merupakan utilitas opsional untuk memindahkan data dari database SQLite lama ke PostgreSQL. File tersebut bukan database aktif yang digunakan server. Instalasi baru cukup menggunakan skrip `backend/docs/database.sql`.

## Keamanan

Jangan mengunggah file `.env`, password, token, atau kredensial database ke GitHub. Gunakan nilai rahasia sendiri pada konfigurasi lokal dan gunakan `JWT_SECRET` acak minimal 32 karakter pada production.
