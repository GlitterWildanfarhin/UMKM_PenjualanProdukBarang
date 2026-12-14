# Dokumentasi Database LokalKarya Kediri

Backend menggunakan PostgreSQL melalui package `pg`. Skema database yang dijalankan untuk instalasi baru berada di [database.sql](database.sql). File SQL tersebut membuat empat tabel: `users`, `products`, `orders`, dan `order_items`.

## Struktur tabel

### 1. `users`

Menyimpan akun pengguna dan peran akses.

| Kolom | Tipe | Ketentuan |
|---|---|---|
| id | INTEGER | Primary key, identity |
| name | TEXT | Wajib diisi |
| email | TEXT | Wajib diisi dan unik |
| password_hash | TEXT | Wajib diisi; menyimpan hash kata sandi |
| role | TEXT | Default `customer`; hanya `customer` atau `admin` |
| created_at | TIMESTAMP | Default waktu saat data dibuat |

### 2. `products`

Menyimpan katalog produk UMKM.

| Kolom | Tipe | Ketentuan |
|---|---|---|
| id | INTEGER | Primary key, identity |
| name | TEXT | Wajib diisi |
| description | TEXT | Default string kosong |
| category | TEXT | Wajib diisi |
| price | INTEGER | Wajib diisi, nilai minimal 0 |
| stock | INTEGER | Default 0, nilai minimal 0 |
| image_url | TEXT | Default string kosong |
| created_at | TIMESTAMP | Default waktu saat data dibuat |

### 3. `orders`

Menyimpan data utama transaksi/pesanan.

| Kolom | Tipe | Ketentuan |
|---|---|---|
| id | INTEGER | Primary key, identity |
| user_id | INTEGER | Foreign key ke `users.id` |
| status | TEXT | Default `pending`; dibatasi ke `pending`, `processing`, `shipped`, `completed`, atau `cancelled` |
| total | INTEGER | Wajib diisi, nilai minimal 0 |
| created_at | TIMESTAMP | Default waktu saat data dibuat |

### 4. `order_items`

Menyimpan rincian produk pada setiap pesanan.

| Kolom | Tipe | Ketentuan |
|---|---|---|
| id | INTEGER | Primary key, identity |
| order_id | INTEGER | Foreign key ke `orders.id`; detail terhapus jika pesanan dihapus |
| product_id | INTEGER | Foreign key ke `products.id`; menjadi NULL jika produk dihapus |
| product_name | TEXT | Menyimpan nama produk saat transaksi |
| price | INTEGER | Harga saat transaksi, nilai minimal 0 |
| quantity | INTEGER | Jumlah produk, harus lebih dari 0 |

## Relasi antartabel

- Satu pengguna pada `users` dapat memiliki banyak pesanan pada `orders`.
- Satu pesanan pada `orders` dapat memiliki banyak rincian pada `order_items`.
- Satu produk pada `products` dapat muncul pada banyak rincian pesanan.
- `order_items.product_id` menggunakan `ON DELETE SET NULL`, sedangkan `order_items.order_id` menggunakan `ON DELETE CASCADE`.

## Indeks

Skrip `database.sql` membuat indeks pada `orders.user_id` dan `order_items.order_id` untuk membantu pencarian berdasarkan relasi tersebut.

## Konsistensi transaksi

Proses checkout pada backend menggunakan transaksi PostgreSQL (`BEGIN`, `COMMIT`, dan `ROLLBACK`). Data produk dikunci saat pemeriksaan stok, total dihitung berdasarkan harga yang dibaca dari database, lalu stok diperbarui dalam transaksi yang sama.

## Membuat database

Setelah database PostgreSQL dibuat, jalankan dari folder `backend`:

```bash
psql -h localhost -U postgres -d localkarya -f docs/database.sql
```

Sesuaikan parameter koneksi dengan lingkungan masing-masing. Rincian skema yang dijalankan tetap mengacu pada file [database.sql](database.sql).
