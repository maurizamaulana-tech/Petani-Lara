> **Catatan migrasi:** Folder ini adalah prototype frontend yang dipertahankan sebagai referensi tampilan. Jalur login admin terpisah sudah dinonaktifkan; `admin/login.html` hanya mengalihkan ke `login.html`. Untuk autentikasi dan database sesungguhnya, gunakan aplikasi Laravel di folder utama ZIP ini. Semua role (buyer, seller, admin) masuk melalui `/login`; role ditentukan backend dari kolom `users.role`.

# Lumbung Tani Digital — Multi-page Frontend Prototype

Frontend untuk studi kasus **Website Pasar Digital Hasil Tani Terpadu “Desa Tani Makmur”**, Kecamatan Gondanglegi, Kabupaten Malang. Tampilan mengikuti pembagian layar pada rancangan Figma: home, login peran, daftar hasil panen, detail petani/komoditas, profil pengguna, serta panel administrasi.

## 1. Menjalankan website

1. Ekstrak folder proyek.
2. Buka `index.html` dengan browser modern, atau jalankan web server lokal dari folder proyek, misalnya `python -m http.server 8000`.
3. Buka `http://localhost:8000`.
4. Tidak membutuhkan proses build atau instalasi dependency.

Untuk berpindah halaman, gunakan navigasi di website. Setiap layar berada pada file HTML terpisah.

## 2. Pembagian halaman

| Halaman | File | Fungsi |
|---|---|---|
| Beranda | `index.html` | Informasi pasar, komoditas populer, ringkasan fitur |
| Login prototype | `login.html` | Simulasi login buyer/seller; autentikasi nyata berada di aplikasi Laravel utama |
| Katalog | `catalog.html` | Daftar hasil panen, kategori, pencarian, pengurutan |
| Detail komoditas | `product.html?id=1` | Profil petani, foto panen, harga/kg, stok, rating, lokasi |
| Keranjang | `cart.html` | Jumlah produk, subtotal, jadwal pengambilan, checkout demo |
| Profil pembeli | `profile.html` | Edit akun dan minat komoditas |
| Riwayat pesanan | `orders.html` | Daftar permintaan pembelian |
| Dashboard penjual | `seller/dashboard.html` | Ringkasan dan produk penjual |
| Komoditas saya | `seller/products.html` | Melihat, menambah, mengedit, dan menghapus komoditas milik akun penjual |
| Alih login admin lama | `admin/login.html` | Redirect kompatibilitas ke `login.html`; tidak ada form login admin terpisah |
| Dashboard admin | `admin/index.html` | Ringkasan seluruh website |
| Kelola komoditas | `admin/products.html` | Daftar semua komoditas |
| Atur harga | `admin/prices.html` | Tabel peninjauan harga |
| Kelola akun | `admin/users.html` | Daftar akun pembeli, penjual, dan admin |
| Kelola pesanan | `admin/orders.html` | Daftar pesanan lintas pengguna |
| Edit akun admin | `admin/account.html` | Pengaturan akun administrator |

## 3. Interaksi dan desain

- Halaman dibuat terpisah, bukan satu halaman panjang dengan pergantian konten semu.
- Hover/focus pada kartu komoditas dan ringkasan menampilkan panel informasi berkontras tinggi. Posisi panel disesuaikan agar tetap terbaca pada layar kecil, dengan transisi singkat berbasis opacity/transform.
- Foto cabai, padi, beras, bawang, jagung, sawah, dan kegiatan panen menggunakan foto nyata beresolusi tinggi dari Pexels CDN. Aset ilustrasi avatar Figma tetap digunakan untuk identitas petani demo.
- Daftar fotografer, resolusi sumber, dan tautan foto terdapat pada `ASSET-CREDITS.md`.
- Animasi idle pada hero image, label, dan avatar; tetap menghormati `prefers-reduced-motion`.
- Pencarian, kategori, sorting harga/rating/lokasi (A–Z), detail produk, keranjang, dan checkout demo tersedia. Pemilihan kategori dan pengurutan katalog memakai transisi halus tanpa memuat ulang seluruh halaman. Rating pada pengurutan mengikuti nilai penilaian petani yang sudah diberikan; bila belum ada, data rating demo produk masih menjadi nilai pengganti.
- Data contoh produk/akun/pesanan tidak merepresentasikan harga pasar aktual.

## 4. Profil, foto akun, dan rating petani

- Registrasi akun demo menyediakan unggah foto profil opsional. Pembeli dapat mengganti foto pada `profile.html`; penjual dapat mengganti nama dan foto pada dashboard penjual.
- Foto dibatasi ke JPG, PNG, atau WebP, ukuran file awal maksimal 6 MB, lalu diperkecil menjadi maksimal 640 px sebelum disimpan pada `localStorage` browser.
- Pada detail hasil panen, pembeli yang sudah login dapat memberi rating 1–5 bintang dan ulasan singkat untuk petani. Satu akun pembeli memiliki satu rating per petani dan dapat memperbaruinya. Daftar ulasan ditampilkan dalam kartu dan ulasan baru mendapat animasi masuk.
- Rating, ulasan, akun demo, dan foto hanya tersimpan di browser yang sedang digunakan. Data tidak tersinkron antarperangkat dan akan hilang bila data situs/browser dibersihkan.
- Fitur tersebut masih simulasi frontend. Untuk penggunaan nyata, akun, foto, dan ulasan harus disimpan melalui backend, dengan validasi akses dan pembatasan rating dari pembeli yang benar-benar bertransaksi.

## 5. Foto dan sumber aset

Foto HD dimuat langsung dari CDN Pexels pada resolusi sumber tinggi. Koneksi internet diperlukan untuk foto eksternal; jika beberapa foto utama gagal dimuat, frontend akan mencoba aset lokal dari rancangan awal. Periksa `ASSET-CREDITS.md` untuk sumber dan atribusi. Harga, stok, nama petani, lokasi, dan rating tetap merupakan data contoh yang tidak diverifikasi.

## 6. Mode demo dan keamanan admin

**Penting: folder ini hanya prototype frontend dan belum menjadi aplikasi backend.** Login buyer/seller di sini menggunakan simulasi `sessionStorage`; produk, keranjang, profil, dan pesanan contoh memakai `localStorage`. Jangan gunakan penyimpanan browser tersebut untuk autentikasi atau transaksi produksi.

- Form demo pada `login.html` hanya untuk memeriksa alur buyer/seller dan role akun demo yang tersimpan di browser.
- Jalur lama `admin/login.html` sekarang mengalihkan pengguna ke `login.html`; tidak lagi ada form admin terpisah.
- Login produksi untuk semua role tersedia pada aplikasi Laravel di folder utama ZIP melalui satu URL `/login`. Laravel membaca `users.role` dan mengarahkan admin ke `/admin/dashboard`, petani ke `/seller/dashboard`, dan pembeli ke `/buyer/dashboard`.
- Registrasi publik hanya menerima buyer/seller. Admin dibuat melalui `AdminUserSeeder` setelah `ADMIN_PASSWORD` diatur pada `.env`.
- Backend Laravel menerapkan middleware `role` dan memvalidasi kepemilikan produk/pesanan pada server.

Lihat `../README.md` untuk instruksi setup Laravel, konfigurasi database, dan pembuatan akun admin.

## 7. Struktur folder

```text
lumbung-tani-digital/
├── index.html
├── login.html
├── catalog.html
├── product.html
├── cart.html
├── profile.html
├── orders.html
├── seller/
│   ├── dashboard.html
│   └── products.html
├── admin/
│   ├── login.html
│   ├── index.html
│   ├── products.html
│   ├── prices.html
│   ├── users.html
│   ├── orders.html
│   └── account.html
└── assets/
    ├── css/app.css
    ├── js/app.js
    └── img/
```

## 8. Update interaksi pembeli, profil petani, dan pengambilan

- Profil setiap petani menggunakan potret stok Pexels yang berbeda. Foto tersebut hanya ilustrasi data demo, bukan identitas petani sebenarnya. Ganti dengan potret petani yang telah mendapat persetujuan sebelum rilis publik.
- Tombol akun/login membuka floating login window. Pengguna dapat memilih masuk atau membuat akun demo, termasuk mengunggah foto profil saat registrasi. Login demo menerima nama pengguna dan password minimal empat karakter; password tidak disimpan. Sesi demo disimpan di `sessionStorage`.
- Aksi tambah ke keranjang, pesan sekarang, membuka keranjang, checkout, dan mengirim rating memerlukan role `buyer`. Pengunjung yang belum login diarahkan ke modal login pembeli. Penjual tidak dapat membeli atau memberi rating dengan sesi penjual.
- Halaman detail menampilkan lokasi pencarian petani di peta Google Maps serta jadwal pengambilan per hari dan slot jam. Alamat dan jadwal merupakan contoh; titik lokasi harus diverifikasi dan jadwal akhir harus dikonfirmasi oleh petani.
- Jadwal pengambilan dipilih pada halaman detail produk dan disimpan pada item keranjang masing-masing. Checkout memeriksa bahwa setiap item memiliki tanggal dan waktu yang valid untuk hari layanan petani.
- Transisi antarhalaman memakai View Transitions API jika didukung browser dan animasi fade/slide sebagai fallback. Preferensi `prefers-reduced-motion` dihormati.
- Saat website pertama kali dibuka, layar loading beranimasi menampilkan identitas Lumbung Tani Digital sebelum konten tampil. Animasi menghormati `prefers-reduced-motion`.
- Pada halaman detail produk, thumbnail galeri dapat diklik untuk mengganti foto utama. Foto cover selalu ditampilkan sebagai thumbnail pertama.
- Form tambah/edit komoditas memisahkan foto cover utama dan hingga empat foto pendukung. Foto cover dipakai pada katalog dan foto utama detail; foto pendukung tampil di galeri detail. Foto dikompresi sebelum disimpan.

**Keamanan:** pembatasan role di frontend ini hanya untuk alur prototype. `sessionStorage` dan JavaScript dapat diubah oleh pengguna, jadi tidak boleh dianggap sebagai sistem autentikasi produksi. Backend wajib memeriksa sesi, role pembeli, kepemilikan data, stok, jadwal, dan otorisasi checkout untuk setiap endpoint pesanan/keranjang.


## 9. Dashboard petani dan pengelolaan komoditas

- Akun Penjual mendapatkan tombol **Kelola produk** pada navigasi sebagai pengganti pintasan keranjang. Tombol tindakan pada katalog dan detail produk juga diarahkan ke pengelolaan produk.
- Dashboard penjual menampilkan produk milik akun aktif saja, dengan aksi lihat dan edit. Akun yang belum menerbitkan produk mendapatkan tampilan kosong dan tombol tambah produk.
- Form produk mendukung foto komoditas sendiri (JPG, PNG, WebP; ukuran awal maksimal 6 MB), pratinjau foto, kompresi otomatis, tambah produk, edit produk, dan hapus produk.
- Kategori bawaan diperluas menjadi Padi, Cabai, Bawang, Jagung, Sayuran, Buah-buahan, Umbi-umbian, Kacang-kacangan, Rempah-rempah, Perkebunan, dan Hasil kebun lainnya. Penjual dapat memasukkan kategori buatan sendiri; kategori tersimpan akan muncul pada filter katalog.
- UI pemilih foto profil diperbarui untuk halaman profil pembeli, dashboard penjual, serta pendaftaran akun.
- Aturan responsive tambahan mencakup menu admin, tabel yang dapat digulir di HP, dashboard penjual, kartu inventaris, form, profil, dan navigasi.

Semua fitur pengelolaan produk dan kategori pada mode ini menggunakan penyimpanan browser (`localStorage`). Data tidak otomatis tersinkron antarperangkat atau antarbrowser. Untuk implementasi produksi, foto perlu dikirim ke object storage dan data produk/kategori dikelola melalui API dengan otorisasi kepemilikan produk.


## 3. Pembaruan interaksi profil dan komoditas

- Setelah pembeli atau petani menyimpan profil, website menampilkan notifikasi sukses beranimasi dengan ikon centang.
- Setelah komoditas ditambah atau diperbarui, notifikasi sukses tetap muncul setelah pengguna diarahkan kembali ke dashboard petani.
- Dari halaman profil toko petani (`seller/dashboard.html`), tersedia akses langsung **Komoditas saya** dan **Tambah komoditas**.
- Halaman `seller/products.html` menampilkan inventaris milik akun yang sedang masuk. Setiap komoditas dapat diedit atau dihapus; tombol edit membuka formulir dengan data produk terisi.
- Perubahan ini tetap menggunakan `localStorage`/`sessionStorage` pada prototype, sehingga belum tersinkron antarperangkat atau pengguna.
