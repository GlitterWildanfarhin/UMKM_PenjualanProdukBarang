# LokalKarya Kediri – Backend API

REST API marketplace produk UMKM lokal menggunakan Node.js, Express 5, SQLite (`node:sqlite`), bcryptjs, dan JWT.

## Prasyarat dan instalasi

- Node.js 22.5 atau lebih baru.
- Jalankan dari folder `backend`:

```bash
npm install
```

Salin `.env.example` menjadi `.env`, lalu ubah `JWT_SECRET`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD`. Jalankan:

```bash
npm run dev
```

API tersedia di `http://localhost:3000`; pemeriksaan layanan: `GET /api/health`.

## Fitur

- Registrasi/login, bcrypt password hashing, JWT 7 hari.
- Role-based access control: customer dan admin.
- CRUD produk khusus admin.
- Katalog publik dengan pencarian, filter kategori/ketersediaan stok, pengurutan, dan pagination.
- Checkout transaksional, pemeriksaan stok, pengurangan stok, dan riwayat pesanan.
- Dashboard admin, daftar pesanan dengan filter status dan pagination, serta perubahan status.
- Validasi input, kode HTTP konsisten, dan error response JSON.

## Endpoint dan panduan

Lihat [`docs/API.md`](docs/API.md) untuk kontrak endpoint, parameter, contoh payload, dan kode respons. Lihat [`docs/DATABASE.md`](docs/DATABASE.md) untuk ERD konseptual, relasi, dan kamus data.

## Database

Database tersimpan pada `data/localkarya.sqlite` dan dibuat otomatis ketika server pertama kali berjalan. Folder data lokal tidak di-commit; data awal produk dan akun admin dibuat dari konfigurasi environment saat database kosong.

**Teknologi saat ini adalah SQLite lokal, bukan Supabase.** Migrasi ke Supabase memerlukan perubahan lapisan database dan pengujian ulang.

## Keamanan

- Jangan commit `.env` atau file database lokal.
- Gunakan `JWT_SECRET` acak minimal 32 karakter pada production.
- Atur `CORS_ORIGIN` ke origin frontend yang dipercaya (pisahkan dengan koma).
- Ganti password admin demo sebelum penggunaan bersama/production.
