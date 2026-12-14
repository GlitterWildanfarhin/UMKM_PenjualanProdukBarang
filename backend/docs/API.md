# Dokumentasi REST API – LokalKarya Kediri

Backend berjalan pada `http://localhost:3000` secara default. Semua request yang mengirim body menggunakan format JSON. Endpoint yang memerlukan autentikasi harus menyertakan header:

```http
Authorization: Bearer <token>
```

Token diperoleh melalui endpoint login dan berlaku selama 7 hari.

## 1. Health dan kategori

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| GET | `/api/health` | Publik | Memeriksa status API dan menampilkan jenis database |
| GET | `/api/categories` | Publik | Mengambil daftar kategori produk |

Kategori yang tersedia: `Batik`, `Anyaman`, `Kerajinan Tangan`, dan `Aksesoris`.

## 2. Produk publik

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| GET | `/api/products` | Publik | Mengambil daftar produk |
| GET | `/api/products/:id` | Publik | Mengambil detail satu produk |

Parameter query untuk `GET /api/products`:

| Parameter | Keterangan |
|---|---|
| search | Pencarian pada nama atau deskripsi produk |
| category | Filter kategori yang tersedia |
| stockStatus | `available` untuk stok lebih dari 0 atau `out_of_stock` untuk stok 0 |
| sortBy | `newest`, `name`, atau `price` |
| sortOrder | `asc` atau `desc` |
| page | Nomor halaman, minimal 1; default 1 |
| limit | Jumlah data per halaman, default 12 dan maksimal 50 |

Contoh:

```http
GET /api/products?search=batik&category=Batik&stockStatus=available&sortBy=price&sortOrder=asc&page=1&limit=10
```

Respons daftar menggunakan properti `items`, `page`, `limit`, `total`, dan `totalPages`. Setiap produk mengembalikan antara lain `id`, `name`, `description`, `category`, `price`, `stock`, dan `imageUrl`.

## 3. Autentikasi

| Method | Endpoint | Akses | Body |
|---|---|---|---|
| POST | `/api/auth/register` | Publik | `{ "name": "Nama", "email": "nama@email.com", "password": "minimal8" }` |
| POST | `/api/auth/login` | Publik | `{ "email": "nama@email.com", "password": "rahasia" }` |

Registrasi memerlukan nama, email valid, dan password minimal 8 karakter. Respons berhasil berisi objek `user` dan `token`. Password disimpan sebagai hash bcrypt.

## 4. Manajemen produk (admin)

Semua endpoint pada bagian ini memerlukan token admin.

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/api/products` | Membuat produk |
| PUT | `/api/products/:id` | Memperbarui data produk |
| DELETE | `/api/products/:id` | Menghapus produk |

Body untuk membuat produk:

```json
{
  "name": "Batik Kediri",
  "description": "Batik khas Kediri",
  "category": "Batik",
  "price": 150000,
  "stock": 10,
  "imageUrl": ""
}
```

Untuk `PUT`, kirim field yang ingin diperbarui. Field yang tidak dikirim akan menggunakan nilai sebelumnya.

## 5. Pesanan

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | `/api/orders` | Pengguna login | Membuat pesanan/checkout |
| GET | `/api/orders/me` | Pengguna login | Mengambil riwayat pesanan milik pengguna |
| GET | `/api/admin/orders` | Admin | Mengambil daftar pesanan |
| PATCH | `/api/admin/orders/:id/status` | Admin | Mengubah status pesanan |
| GET | `/api/admin/dashboard` | Admin | Mengambil ringkasan dashboard dan pesanan terbaru |

Body checkout:

```json
{
  "items": [
    { "productId": 1, "quantity": 2 }
  ]
}
```

Parameter query `GET /api/admin/orders`:

- `status`: filter status opsional.
- `page`: nomor halaman, default 1.
- `limit`: jumlah data per halaman, default 12 dan maksimal 50.

Body perubahan status:

```json
{ "status": "processing" }
```

Status yang diterima: `pending`, `processing`, `shipped`, `completed`, dan `cancelled`. Pesanan yang sudah `cancelled` tidak dapat diaktifkan kembali. Ketika pesanan dibatalkan, stok item terkait dikembalikan oleh backend.

## 6. Kode respons

| Kode | Makna umum |
|---|---|
| 201 | Data berhasil dibuat |
| 204 | Data berhasil dihapus tanpa body respons |
| 400 | Input, parameter, atau status tidak valid |
| 401 | Belum login atau token/kredensial tidak valid |
| 403 | Pengguna tidak memiliki hak akses |
| 404 | Data atau endpoint tidak ditemukan |
| 409 | Konflik, misalnya email sudah digunakan atau stok tidak mencukupi |
| 500 | Kesalahan internal server |

Respons error menggunakan format JSON:

```json
{ "error": "Pesan kesalahan" }
```

Dokumentasi ini mengikuti route yang didefinisikan di `src/server.js`. Jika route backend berubah, dokumentasi API perlu diperbarui kembali.
