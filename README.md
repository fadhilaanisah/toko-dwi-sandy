# Toko Dwi Sandy

Website toko sederhana dengan tampilan customer dan admin. `index.html` adalah halaman utama; data demo disimpan di browser menggunakan localStorage.

### 🗂️ Struktur File

```
project/
├── index.html
├── admin-login.html
├── checkout.html
├── dashboard-admin.html
├── kelola-pesanan.html
├── kelola-produk.html
├── kelola-user.html
├── keranjang.html
├── login.html
├── produk.html
├── profil.html
├── register.html
├── api.php                  # Backend PHP
├── database.sql             # Schema MySQL
├── components/              # Potongan HTML komponen
├── assets/
│   ├── icons/
│   └── images/
├── css/
│   ├── admin.css
│   ├── checkout.css
│   ├── login.css
│   ├── navbar.css
│   ├── produk.css
│   └── style.css
├── js/
│   ├── admin.js
│   ├── cart.js
│   ├── checkout.js
│   ├── login.js
│   ├── main.js
│   ├── produk.js
│   └── register.js
├── PANDUAN_DATABASE.md
├── QUICK_START.md
└── RINGKASAN.md
```

Dokumentasi: [Quick Start](QUICK_START.md), [Panduan Database](PANDUAN_DATABASE.md), dan [Ringkasan](RINGKASAN.md).

`assets/icons/` dan `assets/images/` saat ini kosong. GitHub tidak menyimpan folder kosong; tambahkan file aset atau file penanda jika folder tersebut perlu ditampilkan di repository.

## 🚀 Cara Setup

### 1. Setup Database MySQL
```sql
-- Buat database baru
CREATE DATABASE toko_dwi_sandy;

-- Import file database.sql
mysql -u root -p toko_dwi_sandy < database.sql
```

### 2. Konfigurasi PHP Backend
Edit file `api.php` dan sesuaikan konfigurasi database:
```php
$db_host = 'localhost';
$db_user = 'root';          // Sesuaikan dengan username MySQL Anda
$db_pass = '';              // Sesuaikan dengan password MySQL Anda
$db_name = 'toko_dwi_sandy';
```

### 3. Upload ke Server Web
- Upload semua file ke folder root website Anda
- Pastikan folder `css/`, `js/`, `assets/` dapat diakses

> GitHub Pages hanya melayani file statis dan tidak menjalankan PHP. Untuk menggunakan `api.php` dan MySQL, deploy proyek ke server yang mendukung PHP dan MySQL.

## 📱 Fitur Utama

### For Users (Customer)
- ✅ Register / Login dengan validasi
- ✅ Browse produk by kategori
- ✅ Search produk
- ✅ Add to cart
- ✅ Favorit produk
- ✅ Checkout (Cash/QRIS)
- ✅ Tracking pesanan
- ✅ Dark mode

### For Admin
- ✅ Login admin (demo: admin.demo@example.com / DemoAdmin123!)
- ✅ Tampilan terpisah dari menu customer
- ✅ Kelola produk (CRUD)
- ✅ Update stok
- ✅ Filter produk

## 🔐 Autentikasi

### Admin (Hardcoded)
- Email: `admin.demo@example.com`
- Password: `DemoAdmin123!`
- Buka `admin-login.html` untuk langsung ke form login admin
- Akun demo ini tidak disimpan di database; database hanya dipakai untuk data customer/API

### Customer (Database)
- Register: Username, Email, Password
- Login: Email + Password
- Password di-hash dengan bcrypt

## 📊 Database Tables

### users
Menyimpan data pengguna yang melakukan registrasi
- id (INT, PK)
- username (VARCHAR, UNIQUE)
- email (VARCHAR, UNIQUE)
- password (VARCHAR, hashed)
- created_at, updated_at (TIMESTAMP)

### products
Menyimpan data produk
- id (INT, PK)
- name, price, stock, category
- description, image_url
- created_at, updated_at

### orders
Menyimpan data pesanan
- id (INT, PK)
- order_number, user_id
- total_price, payment_method
- status, dates

### order_items
Detail item dalam pesanan

### favorites
Produk favorit user

## 🔧 API Endpoints

### POST /api.php/register.php
Register user baru
```json
{
  "username": "john",
  "email": "john@email.com",
  "password": "password123",
  "confirm_password": "password123"
}
```

### POST /api.php/login.php
Login user
```json
{
  "email": "john@email.com",
  "password": "password123"
}
```

### GET /api.php/products.php
Ambil produk
```
?category=Kebutuhan Harian  (optional)
```

### GET /api.php/get-user.php
Ambil data user
```
?id=1
```

## 🎨 Tema & Warna

- Primary: #0f8a5f (Hijau)
- Accent: #c89b3c (Gold)
- Dark mode tersedia

## 📝 Catatan Penting

1. **LocalStorage**: Untuk testing, data disimpan di localStorage browser (customer)
2. **Database**: Untuk production, gunakan database MySQL (sudah siap di api.php)
3. **Admin Panel**: Akses via tombol Login → Tab Admin
4. **Payment**: Mock payment (tidak real transaksi)
5. **Images**: Menggunakan placeholder dari picsum.photos

## 🐛 Testing

Buka `index.html` di browser dan coba:
1. Register akun baru
2. Login
3. Browse produk
4. Add to cart
5. Checkout
6. Tracking pesanan
7. Admin login (gunakan demo credentials)

## 📱 Responsive Design

- Desktop: ✅ Optimal
- Tablet: ✅ Supported
- Mobile: ✅ Supported

## 🌙 Dark Mode

Tekan tombol bulan (🌙) di navbar untuk toggle dark mode.

---

**Dibuat untuk Toko Dwi Sandy**
*Modified at: 2024*
