# LokalKarya Kediri – Backend API

REST API marketplace produk UMKM lokal menggunakan Node.js, Express 5, PostgreSQL, `pg`, bcryptjs, dan JWT.

## Prasyarat

- Node.js 22.5 atau lebih baru.
- PostgreSQL 14 atau lebih baru.
- Database PostgreSQL kosong bernama `localkarya` (atau nama lain sesuai konfigurasi).

## Instalasi dan konfigurasi

Jalankan perintah dari folder `backend`:

```bash
npm install
```

Salin `.env.example` menjadi `.env`, lalu sesuaikan konfigurasi database, `JWT_SECRET`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD`.

Aplikasi menerima salah satu cara konfigurasi koneksi berikut:

- `DATABASE_URL`, atau
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, dan `DB_PASSWORD`.

Jika `DATABASE_URL` diisi, konfigurasi tersebut yang digunakan.

## Membuat skema database

Buat database PostgreSQL terlebih dahulu, kemudian jalankan skrip:

```bash
psql -h localhost -U postgres -d localkarya -f docs/database.sql
```

Sesuaikan host, user, dan nama database dengan konfigurasi lokal. Skrip membuat tabel `users`, `products`, `orders`, `order_items`, beserta indeks yang diperlukan.

## Menjalankan dan memeriksa backend

```bash
npm run db:check
npm run dev
```

API berjalan pada `http://localhost:3000` secara default. Periksa layanan melalui `GET /api/health`.

## Fitur API

- Registrasi dan login dengan password bcrypt serta JWT berlaku 7 hari.
- Role pengguna `customer` dan `admin`.
- Katalog produk publik, pencarian, filter kategori/stok, pengurutan, dan pagination.
- CRUD produk khusus admin.
- Checkout dengan transaksi PostgreSQL, penguncian stok, dan riwayat pesanan.
- Dashboard admin, daftar pesanan, dan perubahan status pesanan.

Daftar endpoint dan contoh payload tersedia di [docs/API.md](docs/API.md). Struktur tabel dan relasi tersedia di [docs/DATABASE.md](docs/DATABASE.md), sedangkan DDL yang dapat dijalankan ada di [docs/database.sql](docs/database.sql).

## Migrasi data lama SQLite (opsional)

File `src/migrate-sqlite-to-postgres.js` hanya digunakan jika tim memiliki database SQLite lama di `data/localkarya.sqlite` dan memang perlu memindahkan datanya ke PostgreSQL. File tersebut bukan bagian dari proses menjalankan aplikasi baru.

Migrasi membutuhkan file SQLite sumber dan konfigurasi koneksi PostgreSQL yang valid. Jalankan dari folder `backend`:

```bash
node src/migrate-sqlite-to-postgres.js
```

Cadangkan kedua database sebelum menjalankan migrasi. Untuk instalasi baru, cukup buat skema menggunakan `docs/database.sql`; migrasi SQLite tidak diperlukan.

## Keamanan

- Jangan commit file `.env`, kredensial, atau salinan database.
- Gunakan `JWT_SECRET` acak minimal 32 karakter pada production.
- Ganti password admin contoh sebelum penggunaan bersama/production.
- Atur `CORS_ORIGIN` hanya ke origin frontend yang dipercaya.
