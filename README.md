# LokalKarya Kediri — UMKM Penjualan Produk Barang

Platform marketplace UMKM lokal Kediri untuk produk batik, anyaman, kerajinan tangan, dan aksesoris.

## Struktur
- `backend/` — REST API Node.js dan Express.js, autentikasi JWT, serta akses database PostgreSQL.
- `frontend/` — antarmuka pengguna.
- `backend/docs/database.sql` — skrip DDL untuk membuat empat tabel database.

## Teknologi Backend
Node.js, Express.js, PostgreSQL, node-postgres (`pg`), bcryptjs, dan JSON Web Token (JWT).

## Persyaratan
- Node.js 22.5 atau lebih baru.
- PostgreSQL 14 atau lebih baru.

## Menjalankan Backend
1. Masuk ke folder backend:
   ```bash
   cd backend
   npm install
   ```
2. Salin `.env.example` menjadi `.env`, kemudian sesuaikan `DATABASE_URL` atau konfigurasi `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, dan `DB_PASSWORD`.
3. Buat database PostgreSQL kosong, lalu jalankan skrip DDL:
   ```bash
   psql "$DATABASE_URL" -f docs/database.sql
   ```
   Jika menggunakan konfigurasi DB_* tanpa DATABASE_URL, jalankan:
   ```bash
   psql -h localhost -U postgres -d localkarya -f docs/database.sql
   ```
4. Jalankan server:
   ```bash
   npm run dev
   ```
5. Periksa API melalui `GET http://localhost:3000/api/health`.

## Konfigurasi Database
Aplikasi menggunakan PostgreSQL. `DATABASE_URL` menjadi konfigurasi koneksi utama jika diisi. Jika tidak, aplikasi menggunakan konfigurasi terpisah `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, dan `DB_PASSWORD`.

## Keamanan
Jangan unggah file `.env`, token, password, atau kredensial database ke GitHub. File rahasia `.env` diabaikan oleh `.gitignore`, sedangkan `.env.example` hanya berisi contoh konfigurasi tanpa kredensial aktif.
