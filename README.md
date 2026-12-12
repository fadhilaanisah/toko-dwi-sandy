# Toko Dwi Sandy

Website demo toko dengan halaman customer dan dashboard admin. Antarmuka dibuat dengan HTML, CSS, dan JavaScript. Data demo disimpan di `localStorage`; API PHP dan skema MySQL tersedia sebagai fondasi backend, tetapi belum dihubungkan ke frontend.

## Menjalankan website

Untuk mencoba demo, jalankan Apache melalui XAMPP lalu buka `http://localhost/project/`. Halaman juga dapat dibuka langsung di browser, tetapi server lokal lebih sesuai untuk navigasi dan penyimpanan data.

Database tidak diperlukan untuk mencoba alur demo.

## Halaman dan fitur

- `index.html` — beranda toko dan daftar semua produk.
- `products.html` — katalog, pencarian, kategori, dan favorit produk.
- `cart.html` — keranjang belanja.
- `checkout.html` — checkout dengan pembayaran QRIS.
- `orders.html` — riwayat dan status pesanan customer.
- `admin.html` — dashboard admin untuk CRUD produk, stok, pesanan, dan konfirmasi pembayaran.
- `admin-login.html` — pintasan ke halaman login admin.

Customer dapat mendaftar/login demo, mencari produk, mengelola keranjang, checkout, dan melihat perubahan status pesanan. Admin dapat memperbarui produk, stok, serta status pesanan. Perubahan pesanan dan notifikasi dapat dicoba dengan membuka customer dan admin di tab berbeda pada browser yang sama.

### Login admin demo

- Email: `admin.demo@example.com`
- Password: `DemoAdmin123!`

Akun tersebut hanya untuk demo lokal dan tidak menggunakan autentikasi backend.

## Pembayaran

QRIS adalah satu-satunya metode pembayaran yang tersedia pada alur baru. Pembayaran QRIS belum terhubung ke payment gateway dan belum ada QR toko yang disediakan; konfirmasi dicatat manual oleh admin. Jangan menganggap pesanan demo sebagai transaksi pembayaran otomatis.

## Penyimpanan dan batasan demo

- Akun demo, produk, keranjang, favorit, dan pesanan disimpan di `localStorage`.
- Data hanya dibagikan oleh tab yang memakai browser dan origin yang sama. Data tidak tersinkron ke perangkat atau customer lain.
- Vercel dalam konfigurasi statis hanya menyajikan frontend. Untuk operasional multi-pengguna, notifikasi lintas perangkat, dan data persisten, diperlukan backend/API serta database yang di-host.
- Jangan gunakan kredensial demo atau penyimpanan browser untuk transaksi maupun data sensitif di produksi.

## Backend PHP dan MySQL (opsional)

`api.php` berisi endpoint dasar registrasi, login, data user, dan produk. Frontend saat ini belum memanggil endpoint tersebut. Untuk menjalankannya:

1. Buat database MySQL `toko_dwi_sandy`.
2. Impor `database.sql` melalui phpMyAdmin atau MySQL client.
3. Sesuaikan `$db_host`, `$db_user`, `$db_pass`, dan `$db_name` pada `api.php`.
4. Jalankan di web server yang mendukung PHP dan MySQL.

GitHub Pages dan hosting Vercel statis tidak menjalankan PHP. Deploy API dan database ke layanan yang mendukung keduanya sebelum mengintegrasikannya dengan frontend.

Tabel yang disediakan oleh skema: `users`, `products`, `orders`, `order_items`, dan `favorites`. Password akun API disimpan menggunakan hashing PHP. Skema dan API tersebut belum otomatis menyimpan pesanan dari demo frontend.

## Struktur proyek

```text
project/
├── index.html
├── products.html
├── cart.html
├── checkout.html
├── orders.html
├── admin.html
├── admin-login.html
├── api.php
├── database.sql
├── css/
│   ├── admin.css
│   ├── checkout.css
│   ├── login.css
│   ├── navbar.css
│   ├── produk.css
│   └── style.css
└── js/
    ├── layout.js
    ├── data.js
    ├── ui.js
    ├── catalog.js
    ├── cart.js
    ├── checkout.js
    ├── admin.js
    └── app.js
```

JavaScript dipisah berdasarkan tanggung jawab: data/penyimpanan, autentikasi dan navigasi, katalog, keranjang, checkout dan pesanan, fungsi admin, serta inisialisasi halaman.
