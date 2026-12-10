# Dokumentasi REST API – LokalKarya Kediri

Base URL lokal: `http://localhost:3000`. Semua body menggunakan JSON. Endpoint privat memakai header `Authorization: Bearer <token>`.

## Health dan katalog

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| GET | `/api/health` | Publik | Status layanan |
| GET | `/api/categories` | Publik | Daftar kategori |
| GET | `/api/products` | Publik | Daftar produk, pencarian, filter, pengurutan, pagination |
| GET | `/api/products/:id` | Publik | Detail produk |

Parameter `GET /api/products`:
- `search`: mencari nama/deskripsi produk.
- `category`: `Batik`, `Anyaman`, `Kerajinan Tangan`, atau `Aksesoris`.
- `stockStatus`: `available` atau `out_of_stock`.
- `sortBy`: `newest`, `name`, atau `price`.
- `sortOrder`: `asc` atau `desc`.
- `page`: nomor halaman (mulai 1); `limit`: jumlah data (maksimal 50).

Contoh: `/api/products?search=batik&category=Batik&stockStatus=available&sortBy=price&sortOrder=asc&page=1&limit=10`.
Respons daftar: `{ "items": [], "page": 1, "limit": 10, "total": 0, "totalPages": 0 }`.

## Akun

| Method | Endpoint | Akses | Body |
|---|---|---|---|
| POST | `/api/auth/register` | Publik | `{ "name": "Nama", "email": "nama@email.com", "password": "minimal8" }` |
| POST | `/api/auth/login` | Publik | `{ "email": "nama@email.com", "password": "rahasia" }` |

Respons berhasil berisi `user` dan `token`. Password disimpan sebagai bcrypt hash; token JWT berlaku 7 hari.

## Produk (admin)

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/api/products` | Membuat produk; body: `name`, `description`, `category`, `price`, `stock`, `imageUrl` |
| PUT | `/api/products/:id` | Memperbarui field produk yang dikirim |
| DELETE | `/api/products/:id` | Menghapus produk |

## Pesanan

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | `/api/orders` | Customer login | Checkout dengan `{ "items": [{ "productId": 1, "quantity": 2 }] }` |
| GET | `/api/orders/me` | Pengguna login | Riwayat pesanan milik pengguna |
| GET | `/api/admin/orders` | Admin | Daftar pesanan; mendukung `status`, `page`, `limit` |
| PATCH | `/api/admin/orders/:id/status` | Admin | Body `{ "status": "processing" }` |
| GET | `/api/admin/dashboard` | Admin | Ringkasan dashboard |

Status pesanan: `pending`, `processing`, `shipped`, `completed`, `cancelled`. Pesanan yang sudah dibatalkan tidak dapat diaktifkan kembali agar stok tidak terhitung ganda.

## Kode respons umum

- `400`: input atau parameter tidak valid.
- `401`: belum login, kredensial salah, atau token tidak valid/kedaluwarsa.
- `403`: role tidak memiliki izin.
- `404`: data atau endpoint tidak ditemukan.
- `409`: email duplikat, stok tidak cukup, atau konflik status.
- `500`: kesalahan internal server.

Respons error berbentuk `{ "error": "pesan" }`.
