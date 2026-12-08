# PetanikuPetanimu — Laravel integration starter

Paket ini menyiapkan prototype frontend PetanikuPetanimu untuk dipindahkan secara bertahap ke Laravel 13. Folder utama adalah aplikasi Laravel; `frontend-prototype/` menyimpan versi HTML/CSS/JS sebelumnya sebagai referensi desain dan interaksi.

## Keputusan arsitektur yang sudah diterapkan

- Satu tabel `users` dengan role `buyer`, `seller`, dan `admin`.
- **Satu halaman login bersama di `/login` untuk pembeli, petani, dan admin.** Tidak ada `admin/login` terpisah. Laravel membaca role dari database dan mengarahkan pengguna ke dashboard masing-masing.
- Registrasi publik hanya menerima role `buyer` atau `seller`. Admin dibuat melalui `AdminUserSeeder`, bukan dari formulir publik.
- Checkout dapat memuat produk dari beberapa petani. Satu `orders` dipecah menjadi beberapa `seller_orders` berdasarkan petani dan slot pengambilan.
- Pembayaran tunai saat pengambilan (`cash_on_pickup`), dicatat per `seller_order`.
- Foto profil dan foto produk menggunakan Laravel public disk di server lokal.
- Hak akses buyer, seller, dan admin diperiksa oleh middleware `role` di backend.

## Persyaratan

- PHP **8.3 atau lebih baru** untuk Laravel 13.
- Composer 2.
- MySQL atau MariaDB, misalnya dari XAMPP.
- Ekstensi PHP: PDO, PDO MySQL, Fileinfo, Mbstring, OpenSSL, Ctype, Tokenizer, XML, dan ekstensi standar Laravel lainnya.

## Menjalankan di Windows + XAMPP

Buka terminal pada folder yang berisi `composer.json`.

1. Install dependency Laravel:

   ```bash
   composer install
   ```

2. Salin file environment:

   ```powershell
   Copy-Item .env.example .env
   ```

   Pada Command Prompt bisa memakai `copy .env.example .env`.

3. Buat database bernama `petaniku` lewat phpMyAdmin atau jalankan SQL:

   ```sql
   CREATE DATABASE petaniku CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

4. Buka `.env`, pastikan koneksi database sesuai XAMPP. Contoh lokal:

   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=petaniku
   DB_USERNAME=root
   DB_PASSWORD=
   ```

5. Isi variabel admin di `.env`. Contoh username/email boleh diganti; buat password pribadi yang kuat, minimal 12 karakter:

   ```env
   ADMIN_NAME="Administrator Petaniku"
   ADMIN_USERNAME=admin
   ADMIN_EMAIL=admin@petaniku.local
   ADMIN_PASSWORD=GANTI_DENGAN_PASSWORD_KUAT_MINIMAL_12_KARAKTER
   ```

   Password admin **tidak ditanam di kode atau ZIP**. Konfigurasi admin dibaca melalui `config/petaniku.php` agar tetap tersedia ketika konfigurasi Laravel di-cache. Seeder juga menolak mengambil alih username yang sudah dipakai akun non-admin.

6. Buat application key, jalankan seluruh migration dan seeder:

   ```bash
   php artisan key:generate
   php artisan migrate --seed
   ```

   `DatabaseSeeder` akan membuat kategori awal dan akun admin dari variabel `ADMIN_*`.

7. Buat symlink file foto dan jalankan server:

   ```bash
   php artisan storage:link
   php artisan serve
   ```

8. Buka `http://127.0.0.1:8000`.

> Untuk XAMPP Apache, document root harus diarahkan ke folder `public/` aplikasi Laravel, bukan ke root project. Untuk pengembangan awal, `php artisan serve` lebih sederhana.

## Login bersama termasuk admin

Semua role menggunakan URL yang sama:

```text
GET  /login
POST /login
```

Tidak ada pilihan role pada form login. Backend memeriksa `username`, `password`, dan `is_active`, lalu mengarahkan role:

| Role pada `users` | Dashboard |
|---|---|
| `buyer` | `/buyer/dashboard` |
| `seller` | `/seller/dashboard` |
| `admin` | `/admin/dashboard` |

Contoh alur admin:

1. Atur `ADMIN_USERNAME` dan `ADMIN_PASSWORD` pada `.env`.
2. Jalankan `php artisan db:seed --class=AdminUserSeeder` (atau `php artisan db:seed` untuk kategori + admin).
3. Buka `/login` yang sama dengan pembeli/petani.
4. Masukkan username dan password admin. Laravel akan mengarahkan akun ber-role `admin` ke dashboard admin.

Form register hanya menerima `buyer` dan `seller`; permintaan `role=admin` ditolak oleh validasi server.

## Struktur database

Migration di `database/migrations/` membuat tabel berikut:

| Tabel | Kegunaan |
|---|---|
| `users` | Akun semua role |
| `buyer_profiles`, `seller_profiles` | Profil khusus masing-masing role |
| `categories`, `products`, `product_images` | Komoditas dan galeri foto |
| `buyer_interests` | Minat kategori pembeli |
| `carts`, `cart_items` | Keranjang pembeli |
| `seller_pickup_schedules` | Jadwal pengambilan yang ditentukan petani |
| `orders` | Transaksi utama pembeli |
| `seller_orders` | Sub-pesanan per petani dan slot pengambilan |
| `order_items` | Snapshot produk, harga, jumlah, dan status |
| `payments` | Pembayaran tunai saat pengambilan |
| `reviews` | Ulasan pembeli terhadap petani |
| `order_status_histories` | Histori status per item pesanan |
| `sessions`, `password_reset_tokens` | Tabel pendukung Laravel |

Lihat `database/README.md` dan `database/erd.mmd` untuk ringkasan data dan ERD.

## Rute inti yang sudah disiapkan

- Publik: `/`, `/catalog`, `/products/{product}`.
- Auth bersama: `/login`, `/register`, `/logout`.
- Pembeli: `/buyer/dashboard`, `/buyer/profile`, `/buyer/cart`, `/buyer/checkout`, `/buyer/orders`.
- Petani: `/seller/dashboard`, `/seller/profile`, `/seller/products`, `/seller/orders`, `/seller/schedules`.
- Admin: `/admin/dashboard`, `/admin/users`, `/admin/products`, `/admin/orders`, `/admin/categories`.

## Perilaku penting

- Akun petani baru berstatus `pending`; admin memverifikasi melalui `/admin/users`. Produk petani pending tetap `draft` dan tidak ditampilkan dalam katalog publik.
- Saat checkout, server memvalidasi ulang produk, harga, stok, status verifikasi petani, dan jadwal pengambilan. Stok dikurangi di dalam database transaction.
- Jika checkout berisi produk dari beberapa petani, satu nomor transaksi utama dibuat di `orders`, lalu dipecah ke beberapa `seller_orders`.
- Petani hanya dapat melihat `seller_orders` miliknya. Perubahan status per item dicatat ke `order_status_histories`.
- Status `completed` berarti proses pengambilan selesai dan uang tunai telah diterima petani. Pembayaran akan menjadi `paid` ketika seluruh item pada bagian pesanan tersebut sudah selesai atau ditolak.
- Produk yang sudah memiliki riwayat pesanan tidak dihapus permanen oleh petani; produk dinonaktifkan agar histori transaksi tidak rusak.

## Batasan paket saat ini

Paket ini adalah **starter integrasi**, bukan klaim bahwa seluruh 17 halaman prototype sudah selesai dipindahkan ke Blade. Backend Laravel untuk autentikasi bersama, role, profil, katalog, upload foto produk, keranjang, checkout multi-petani, status pesanan, admin, migration, model, dan seeder sudah disiapkan. Tampilan Blade awal tersedia untuk alur utama. `frontend-prototype/` tetap disertakan untuk memindahkan detail desain UI secara bertahap.

Hal yang masih perlu diteruskan saat pengembangan:

- Memindahkan seluruh komponen UI lanjutan dari `frontend-prototype` ke Blade.
- Menambahkan penghapusan foto galeri lama secara eksplisit pada halaman edit produk.
- Menambahkan alur reset password dan verifikasi email bila dibutuhkan.
- Menambahkan audit log admin, notifikasi, dan pengaturan kapasitas slot/jadwal bila diperlukan.
- Menjalankan pengujian integrasi di mesin lokal setelah `composer install` dan database disiapkan.

## Pengujian

Test dasar role/login tersedia di `tests/Feature/SharedLoginTest.php`.

```bash
php artisan test
```

Belum ada `vendor/` di dalam ZIP. Jalankan `composer install` terlebih dahulu untuk memasang Laravel dan PHPUnit.

## Catatan keamanan

- Jangan gunakan `APP_DEBUG=true` di production.
- Jangan commit file `.env`.
- Ganti password admin awal sebelum aplikasi dipublikasikan.
- Aktifkan HTTPS dan `SESSION_SECURE_COOKIE=true` di production.
- Jangan mengandalkan `localStorage` atau role dari browser sebagai otorisasi. Seluruh akses penting sudah diarahkan untuk diperiksa di middleware/controller Laravel.
