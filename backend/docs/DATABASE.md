# Rancangan Database

Implementasi backend pada paket ini menggunakan SQLite lokal (`backend/data/localkarya.sqlite`) melalui `node:sqlite`. Ini bukan integrasi Supabase.

## Entitas dan relasi

- `users`: data akun dan role (`customer` atau `admin`).
- `products`: katalog produk, kategori, harga, stok, dan URL gambar.
- `orders`: header transaksi milik satu pengguna.
- `order_items`: rincian item per pesanan; menyimpan nama dan harga saat transaksi agar riwayat tetap terbaca ketika katalog berubah.

Relasi: `users (1) -> (N) orders`; `orders (1) -> (N) order_items`; `products (1) -> (N) order_items` (referensi produk pada detail pesanan menjadi `NULL` jika produk dihapus).

## Kamus data ringkas

| Tabel | Kolom penting | Aturan |
|---|---|---|
| users | id, name, email, password_hash, role, created_at | email unik; role customer/admin |
| products | id, name, description, category, price, stock, image_url, created_at | price dan stock tidak negatif |
| orders | id, user_id, status, total, created_at | user_id mengacu users; total tidak negatif |
| order_items | id, order_id, product_id, product_name, price, quantity | order_id mengacu orders; quantity positif |

## Konsistensi transaksi

Checkout dijalankan dalam transaksi `BEGIN IMMEDIATE` / `COMMIT`; jika validasi atau penyimpanan gagal, proses `ROLLBACK`. Harga total dihitung dari harga produk yang dibaca server, bukan dari total kiriman browser. Stok dikurangi dalam transaksi yang sama.

## Catatan migrasi

Jika keputusan akhir tim/dosen mewajibkan Supabase, skema empat tabel dan relasinya dapat dijadikan dasar migrasi PostgreSQL. Kode koneksi dan query SQLite belum otomatis kompatibel dengan Supabase dan harus diubah serta diuji terpisah.
