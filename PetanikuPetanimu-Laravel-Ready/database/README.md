# Database PetanikuPetanimu

Source of truth struktur database adalah 18 file migration pada `database/migrations`.

## Tabel inti

- `users`: satu tabel akun dengan role `buyer`, `seller`, atau `admin`.
- `buyer_profiles` dan `seller_profiles`: data profil khusus per role.
- `categories`, `products`, `product_images`: katalog produk dan galeri foto cover/pendukung.
- `buyer_interests`: pilihan minat kategori pembeli.
- `carts`, `cart_items`: keranjang dan jadwal pengambilan yang dipilih.
- `seller_pickup_schedules`: jadwal operasional pengambilan per petani.
- `orders`: satu transaksi utama milik pembeli.
- `seller_orders`: bagian transaksi untuk masing-masing petani dan slot pengambilan.
- `order_items`: snapshot nama, harga, satuan, dan jumlah produk saat checkout.
- `payments`: pembayaran tunai saat pengambilan, tercatat per `seller_order`.
- `reviews`: satu ulasan aktif per pembeli untuk setiap petani.
- `order_status_histories`: histori perubahan status per item pesanan.
- `sessions`, `password_reset_tokens`: tabel pendukung autentikasi Laravel.

## Status utama

- Akun petani: `pending`, `verified`, `rejected` pada `seller_profiles.verification_status`.
- Produk: `draft`, `active`, `inactive`, `sold_out`.
- Item pesanan: `pending`, `accepted`, `ready`, `completed`, `rejected`.
- Pembayaran: `unpaid`, `paid`, `cancelled`.
- Metode pembayaran: `cash_on_pickup`.

## Admin

Tidak ada registrasi admin publik. `AdminUserSeeder` membuat atau memperbarui akun admin dari variabel `ADMIN_*` pada `.env`. Isi `ADMIN_PASSWORD` dengan password kuat minimal 12 karakter sebelum menjalankan seeder.
