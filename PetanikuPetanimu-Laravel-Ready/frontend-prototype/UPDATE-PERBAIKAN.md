# Catatan pembaruan — PetanikuPetanimu

Pembaruan diterapkan pada struktur HTML, CSS, dan JavaScript asli. Tidak ada migrasi ke PHP atau framework lain.

## Perubahan

1. **Responsif:** menambahkan skala tipografi berbasis `clamp()`, pengaturan navigasi untuk layar sempit, dan penyesuaian grid, kartu, form, detail produk, profil, serta dashboard.
2. **Transisi halaman:** navigasi memakai fade dan pergeseran halus tanpa blur berlebihan. Transisi menghormati pengaturan `prefers-reduced-motion`.
3. **Tooltip/hover:** memperhalus durasi, bayangan, posisi, dan tampilan panel keterangan serta menjaga panel tetap berada di dalam batas layar pada breakpoint kecil.
4. **Foto profil:** menambahkan pilihan Daftar pada floating login. Foto dapat dipilih saat mendaftar, diubah pada halaman profil pembeli, dan dikelola pada dashboard penjual. Format yang diterima JPG/PNG/WebP, batas file awal 6 MB, lalu gambar dikompres dan diperkecil sampai 640 px.
5. **Hover tambahan:** transisi kartu, tombol, gambar komoditas, dan elemen statistik dirapikan agar konsisten dan tidak berlebihan. Pengaturan `prefers-reduced-motion` tetap dihormati.
6. **Rating petani:** akun pembeli dapat memberi rating 1–5 bintang dan ulasan pada halaman detail hasil panen. Satu akun pembeli hanya memiliki satu rating per petani dan dapat memperbaruinya. Nilai rata-rata dan daftar ulasan akan diperbarui setelah rating dikirim.

## Cara mencoba fitur baru

- Buka `login.html`, pilih **Daftar sekarang**, tentukan peran Pembeli atau Penjual, masukkan nama dan password demo, lalu pilih foto bila diperlukan.
- Akun pembeli dapat mengubah foto profil dari menu akun → halaman Profil.
- Akun penjual dapat mengubah nama dan foto profil pada bagian **Pengaturan Akun** di dashboard penjual.
- Login sebagai Pembeli, buka salah satu produk, lalu gunakan bagian **Penilaian Pembeli** di bawah profil petani untuk memilih bintang dan mengirim ulasan.

## Batasan prototype

Proyek ini tetap berupa frontend prototype dan belum memiliki backend untuk akun, foto, pesanan, atau rating. Data demo akun dan rating disimpan di `localStorage`, sedangkan sesi tetap menggunakan `sessionStorage`. Password tidak disimpan dan proses login demo tidak melakukan autentikasi sungguhan. Rating saat ini hanya dibatasi pada role Pembeli yang aktif; server belum memverifikasi transaksi. Untuk rilis produksi, pindahkan data tersebut ke API/database, simpan foto ke object storage, dan validasi role serta hak memberi rating di server.

7. **Perbaikan hover kartu:** kartu pada bagian Komoditas dan Cara Kerja kini mempertahankan latar solid saat pointer diarahkan ke atasnya. Lapisan kartu juga diatur agar efek transform tidak membuat latar bagian lain terlihat menembus.

8. **Tampilan ulasan petani:** daftar ulasan dirapikan menjadi kartu dengan avatar inisial, identitas pembeli, tanggal, dan label rating. Area formulir serta daftar ulasan dipisahkan agar lebih mudah dibaca dan tetap responsif.
9. **Animasi ulasan baru:** ulasan yang baru dikirim muncul di urutan teratas dengan animasi masuk dan penanda “Baru”; tampilan otomatis mengarahkan perhatian ke ulasan tersebut.
10. **Transisi katalog:** pemilihan kategori, reset filter, dan pengurutan kini memperbarui hasil tanpa memuat ulang seluruh halaman. Area hasil menggunakan View Transition API pada browser yang mendukung, dengan animasi CSS sebagai fallback. Tombol kembali/maju browser tetap memperbarui daftar katalog.
11. **Transisi antarhalaman:** durasi keluar dan masuk halaman diselaraskan agar perpindahan terasa lebih lembut, serta tetap menghormati pengaturan pengurangan gerakan.

12. **Pemilih foto profil:** area pilih foto pembeli, penjual, dan registrasi dibuat lebih jelas dengan pratinjau, tombol pilih foto, dan petunjuk format/ukuran. Foto tetap dikompres sebelum disimpan.
13. **Foto komoditas oleh penjual:** form tambah/edit produk kini menyediakan pemilih foto tersendiri dengan pratinjau gambar, validasi JPG/PNG/WebP dan batas 6 MB, serta kompresi sebelum data disimpan di browser.
14. **Kategori yang lebih beragam:** daftar kategori mencakup Padi, Cabai, Bawang, Jagung, Sayuran, Buah-buahan, Umbi-umbian, Kacang-kacangan, Rempah-rempah, Perkebunan, dan Hasil kebun lainnya. Penjual juga dapat membuat nama kategori sendiri; kategori tersebut otomatis ikut tersedia sebagai filter katalog.
15. **Dashboard penjual:** dashboard menampilkan inventaris milik akun yang sedang masuk, tombol tambah komoditas, ringkasan, dan kartu produk dengan aksi lihat/edit. Produk contoh milik penjual lain tidak lagi ditampilkan sebagai inventaris akun yang belum memiliki produk.
16. **Alur khusus penjual:** pada akun Penjual, tombol yang biasanya membuka keranjang berubah menjadi **Kelola produk**. Tombol tindakan di katalog dan halaman detail juga mengarahkan penjual ke form tambah/edit produk, bukan alur pembelian.
17. **Responsif lintas halaman:** tata letak dashboard admin, menu admin, tabel, profil, form produk, inventaris penjual, kartu produk, navigasi, dan bagian detail disesuaikan untuk layar tablet dan HP. Tabel yang lebar dapat digulir secara horizontal tanpa membuat seluruh halaman melebar.

## Cara mencoba fitur penjual

- Masuk atau daftar menggunakan peran **Penjual**.
- Buka **Kelola produk** di navigasi atau **Tambah komoditas** di dashboard.
- Pilih foto komoditas melalui area **Pilih foto komoditas** untuk melihat pratinjau sebelum diterbitkan.
- Pilih salah satu kategori yang tersedia atau gunakan **Buat kategori sendiri** untuk menambahkan kategori baru.
- Produk yang sudah diterbitkan tampil di inventaris. Gunakan **Edit** untuk memperbarui foto, kategori, harga, stok, lokasi, dan deskripsi.
- Foto produk dan kategori baru disimpan di browser yang digunakan pada mode prototype ini.


## Pembaruan lanjutan — Notifikasi profil dan Komoditas Saya

- Notifikasi sukses setelah pembeli maupun petani menyimpan profil dibuat lebih menonjol dengan ikon centang, animasi masuk, dan indikator waktu.
- Notifikasi sukses untuk tambah/edit komoditas dipertahankan saat navigasi kembali ke dashboard petani.
- Profil toko petani memiliki pintasan langsung **Komoditas saya** serta **Tambah komoditas**.
- Halaman **Komoditas saya** menampilkan inventaris akun petani yang sedang login dengan aksi edit dan hapus per produk.
- Penyimpanan tetap lokal pada browser untuk keperluan prototype.


## Pembaruan tambahan — pemilih foto, kategori admin, dan keranjang

- Pemilih foto profil/komoditas disederhanakan menjadi pratinjau, satu tombol pilih foto, dan keterangan format/ukuran singkat.
- Admin dapat menambah dan menghapus kategori komoditas pada halaman Admin → Product → Tambah Komoditas. Penghapusan kategori memberi peringatan bila masih dipakai produk lama; produk tidak ikut terhapus, dan admin dapat memindahkannya ke kategori aktif melalui edit produk. Minimal satu kategori harus tetap tersedia.
- Pilihan kategori petani dan minat pembeli kini mengikuti daftar kategori yang disimpan di localStorage (`ltd-categories`).
- Tombol keranjang melakukan navigasi eksplisit untuk akun pembeli; alur tambah produk, validasi jadwal, pembaruan jumlah, hapus item, serta checkout dibuat lebih defensif.
- Data kategori pada versi prototype tersimpan pada browser yang sama; sinkronisasi lintas perangkat memerlukan API/backend.


## Pembaruan lanjutan — Rating tanpa reset dan notifikasi ulasan

- Penyebab tampilan seperti ter-reset saat rating dikirim adalah pemanggilan `renderCurrent()` yang membangun ulang seluruh halaman detail produk. Alur ini dihapus dari pengiriman ulasan.
- Setelah ulasan disimpan, hanya kartu rating/ulasan yang diperbarui. Gambar produk, pilihan jadwal pengambilan, kontrol jumlah, dan bagian halaman lain tetap dipertahankan.
- Posisi scroll dipertahankan setelah daftar ulasan diperbarui; ringkasan rating pada detail produk ikut disegarkan.
- Satu pembeli tetap memiliki satu ulasan per petani. Menekan **Perbarui rating** mengubah ulasan yang sudah ada, bukan membuat duplikat atau menambah jumlah ulasan.
- Notifikasi dibedakan menjadi **Ulasan berhasil masuk!** untuk ulasan pertama dan **Ulasan berhasil diperbarui!** untuk perubahan berikutnya. Notifikasi memakai animasi bounce, putaran kecil, dan kilauan bintang serta menghormati `prefers-reduced-motion`.
- Data rating tetap disimpan di `localStorage` untuk mode prototype; penyimpanan lintas perangkat memerlukan backend/database.

## Perbaikan lanjutan — notifikasi simpan profil

- Memperbaiki penyebab pesan `Cannot read properties of null (reading 'src')` setelah profil disimpan. Penyebabnya adalah helper URL aset membaca `document.currentScript.src` saat fungsi dipanggil ulang setelah interaksi; pada saat itu `document.currentScript` sudah bernilai `null`.
- URL skrip kini disimpan satu kali saat inisialisasi dan digunakan kembali untuk membentuk URL aset, sehingga render ulang setelah menyimpan profil tidak lagi gagal karena konteks `currentScript`.
- Proses penyimpanan profil dipisahkan dari proses render tampilan. Setelah data berhasil ditulis, notifikasi **Profil berhasil disimpan!** ditampilkan; kegagalan render tidak lagi salah dilaporkan sebagai kegagalan menyimpan foto/profil.
- URL pemanggilan `app.js` diberi versi baru agar browser memuat skrip terbaru dan tidak memakai cache dari versi yang masih menampilkan ekspresi keranjang sebagai teks.


## Pembaruan animasi notifikasi profil
- Notifikasi simpan profil pembeli dan petani kini memakai varian animasi kartun yang setara dengan notifikasi ulasan.
- Animasi mencakup efek pop/bounce overshoot, rotasi kecil, ikon centang yang memantul, kilauan bintang, serta teks pendamping.
- Fungsi penyimpanan, kompresi foto, dan pembaruan tampilan profil tidak diubah.
- Preferensi `prefers-reduced-motion` tetap dihormati.


## Notifikasi produk kartun

- Notifikasi setelah petani menambahkan atau memperbarui komoditas kini menggunakan animasi kartun yang sama seperti notifikasi simpan profil.
- Notifikasi dibawa ke dashboard setelah navigasi, termasuk varian animasinya, ikon produk, efek bounce, dan kilauan.


## Animasi notifikasi pembeli menambahkan produk ke keranjang

- Aksi pembeli saat menambahkan komoditas ke keranjang kini menampilkan notifikasi kartun dengan animasi bounce, ikon keranjang yang memantul, dan kilauan bintang.
- Gaya animasi disamakan dengan notifikasi simpan profil, sementara teks dan ikon disesuaikan untuk konteks keranjang belanja.
- Berlaku pada tombol tambah ke keranjang di katalog maupun halaman detail produk, termasuk setelah pembeli menyelesaikan login untuk aksi yang tertunda.


## Loading awal dan galeri foto produk

- Seluruh halaman menampilkan splash loading singkat ketika dimuat, dengan transisi keluar yang halus dan dukungan `prefers-reduced-motion`.
- Thumbnail pada halaman detail produk dapat diklik untuk mengganti gambar utama; tombol galeri mendukung keyboard dan status foto aktif.
- Form petani memiliki unggahan foto cover terpisah serta unggahan hingga empat foto pendukung. Foto cover menjadi gambar katalog dan gambar utama detail, sedangkan foto pendukung masuk ke galeri detail.
- Foto produk dikompresi ke WebP/JPEG sebelum disimpan pada `localStorage`. Fitur ini tetap berupa prototype frontend dan memerlukan backend/object storage untuk penggunaan produksi.


## Pembaruan lanjutan — Profil lebih rapi dan pesanan masuk petani

- Area foto profil pembeli dirapikan menjadi kartu unggah dengan pratinjau yang proporsional, petunjuk singkat, dan tombol pilih foto yang lebih jelas. Field nama, telepon, lokasi, deskripsi, minat komoditas, dan tombol simpan diselaraskan.
- Panel profil toko petani disusun ulang agar identitas, form nama/foto, dan pintasan dashboard memiliki jarak serta hierarki visual yang lebih jelas.
- Dashboard petani sekarang menghitung jumlah pesanan dan pesanan yang menunggu konfirmasi dari data checkout lokal, menggantikan angka contoh statis.
- Ditambahkan halaman `seller/orders.html` / **Pesanan masuk**. Petani hanya melihat item pesanan yang ditujukan kepada nama toko miliknya. Informasi yang ditampilkan mencakup pembeli, telepon, produk, jumlah, harga, subtotal, lokasi, dan jadwal pengambilan.
- Saat checkout, pesanan menyimpan rincian produk per item beserta `farmerOwner`, kuantitas, harga, jadwal, pembeli, dan status. Dengan demikian, satu checkout yang berisi produk dari beberapa petani dapat difilter dengan benar pada masing-masing dashboard.
- Petani dapat mengubah status item menjadi Menunggu konfirmasi, Diterima petani, Siap diambil, Selesai, atau Ditolak. Status tersebut ikut terlihat pada riwayat pesanan pembeli.
- Pesanan lama yang belum memiliki rincian item masih ditampilkan sebagai ringkasan jika nama petani cocok, tetapi tidak bisa mengubah status karena data lamanya belum menyimpan detail yang diperlukan.
- Semua fitur pesanan masih memakai `localStorage` untuk prototype. Pada implementasi produksi, checkout, pembagian akses per petani, pembaruan status, dan notifikasi harus diproses serta diverifikasi oleh backend/database.

## Perbaikan tampilan login dan pemilih foto (8 Desember 2026)
- Memulihkan deklarasi CSS `!important` yang sebelumnya tidak valid akibat proses pemformatan.
- Memastikan bagian unggah foto profil hanya tampil ketika pengguna memilih mode **Daftar sekarang**, bukan saat **Masuk**.
- Menyembunyikan input file bawaan browser; pada mode pendaftaran hanya tombol **Pilih foto** yang terlihat.
- Memperbarui versi cache CSS agar browser memuat stylesheet yang sudah diperbaiki.
