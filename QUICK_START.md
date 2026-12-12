# Quick Start

## Jalankan website

1. Jalankan Apache melalui XAMPP.
2. Buka `http://localhost/project/` atau buka `index.html` langsung di browser.
3. Demo frontend menyimpan data di `localStorage`; database tidak diperlukan untuk mencoba fitur toko.

## Fitur customer

- Daftar atau login melalui menu **Login**.
- Cari dan pilih produk, lalu tambahkan ke keranjang.
- Lanjutkan checkout dan pantau pesanan dari menu **Pesanan**.
- Gunakan tombol tema untuk beralih antara mode terang dan gelap.

## Fitur admin

- Buka `admin-login.html`, atau pilih **Login → Admin**.
- Akun demo: `admin.demo@example.com` / `DemoAdmin123!`.
- Kelola produk, stok, dan produk baru dari dashboard admin.

## Backend PHP dan database (opsional)

`api.php` menyediakan endpoint PHP untuk registrasi dan login. Frontend demo saat ini memakai `localStorage` dan belum terhubung ke endpoint tersebut.

1. Buat database MySQL `toko_dwi_sandy`, lalu import `database.sql`.
2. Sesuaikan kredensial database di `api.php`.
3. Jalankan proyek melalui server yang mendukung PHP dan MySQL.

GitHub Pages hanya melayani file statis, jadi tidak dapat menjalankan `api.php`.

## Struktur utama

```text
project/
├── index.html
├── admin-login.html
├── api.php
├── database.sql
├── assets/
├── components/
├── css/
└── js/
```

Panduan lain: [README](README.md), [Panduan Database](PANDUAN_DATABASE.md), dan [Ringkasan](RINGKASAN.md).
