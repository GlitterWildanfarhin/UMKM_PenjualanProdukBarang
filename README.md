# LokalKarya Kediri — UMKM Penjualan Produk Barang

Platform marketplace UMKM lokal Kediri untuk produk batik, anyaman, kerajinan tangan, dan aksesoris.

## Struktur
- `backend/` — REST API, autentikasi, otorisasi, transaksi, dan database SQLite.
- `frontend/` — antarmuka pengguna (akan ditambahkan pada bagian frontend).

## Backend & Database
Backend dibuat menggunakan Node.js, Express.js, SQLite, bcryptjs, dan JSON Web Token (JWT).

### Menjalankan backend
Persyaratan: Node.js 22.5 atau lebih baru.

```bash
cd backend
npm install
```

Salin `backend/.env.example` menjadi `backend/.env`, lalu isi `JWT_SECRET` dan `ADMIN_PASSWORD` dengan nilai rahasia milik sendiri.

Windows PowerShell:
```powershell
Copy-Item .env.example .env
npm run dev
```

Linux/macOS:
```bash
cp .env.example .env
npm run dev
```

Server berjalan di `http://localhost:3000`. Periksa dengan `GET /api/health`.

**Keamanan:** Jangan unggah file `.env`, token, password, atau database lokal ke GitHub. File `.env` dan database lokal sudah dikecualikan melalui `.gitignore`.
