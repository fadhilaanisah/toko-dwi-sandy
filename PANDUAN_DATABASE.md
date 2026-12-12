# 📚 Dokumentasi Sistem Registrasi & Database

## 🗄️ Database MySQL Setup

### Step 1: Buat Database
```sql
CREATE DATABASE toko_dwi_sandy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 2: Import Schema
Buka file `database.sql` dan jalankan di MySQL client Anda:
```bash
mysql -u root -p toko_dwi_sandy < database.sql
```

Atau copy-paste seluruh isi `database.sql` ke MySQL workbench/phpMyAdmin.

## 👤 Sistem Registrasi User

### Cara Kerja Registrasi

1. **Frontend** (index.html - JavaScript)
   - User mengisi form dengan username, email, password
   - Data divalidasi di browser
   - Data dikirim ke backend API

2. **Backend** (api.php)
   - Menerima POST request ke `/api.php/register.php`
   - Validasi data (email format, password strength)
   - Check duplikasi email/username
   - Hash password dengan PHP password_hash()
   - Insert ke table `users`

3. **Database** (database.sql)
   - Menyimpan di table `users` dengan:
     - username (UNIQUE)
     - email (UNIQUE)
     - password (hashed)
     - timestamps

### Validasi yang Dilakukan

**Frontend:**
- Username tidak kosong
- Email tidak kosong
- Password tidak kosong
- Confirm password tidak kosong
- Password = Confirm password

**Backend:**
- Semua field required
- Password minimal 6 karakter
- Email format valid
- Username tidak ada di database
- Email tidak ada di database
- Password di-hash sebelum disimpan

### Data User yang Disimpan

```sql
-- Table: users
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,  -- hashed password
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contoh data:
-- id: 1
-- username: john_doe
-- email: john@example.com
-- password: $2y$10$... (bcrypt hash)
-- created_at: 2024-05-20 10:30:45
```

## 🔐 Password Security

**Hashing Method:** PHP's `password_hash()` (bcrypt)

```php
// Saat registrasi:
$hashed_password = password_hash($password, PASSWORD_DEFAULT);
// Contoh output: $2y$10$N9qo8uLOickgx2ZMRZoMye7LJYsCmtKvSz6BKWr8N3O...

// Saat login:
if (password_verify($password, $hashed_password)) {
    // Password correct
}
```

## 🔄 Alur Login

1. User input email & password
2. Frontend kirim ke `/api.php/login.php`
3. Backend cari user by email
4. Backend verify password dengan `password_verify()`
5. Jika cocok, return user data (id, username, email)
6. Frontend simpan di localStorage
7. Update UI dengan user info

## 📊 Tabel-tabel Lainnya

### products
Menyimpan data produk yang ditampilkan di toko
```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  price INT NOT NULL,
  stock INT NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  image_url VARCHAR(500)
);
```

### orders
Menyimpan pesanan dari customers
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  user_id INT NOT NULL,
  total_price INT NOT NULL,
  payment_method VARCHAR(50),
  status VARCHAR(50) DEFAULT 'processing',
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### order_items
Detail item dalam setiap pesanan
```sql
CREATE TABLE order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

### favorites
Produk favorit dari user
```sql
CREATE TABLE favorites (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

## 🔌 API Endpoints

### POST /api.php/register.php

**Request:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "confirm_password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Registrasi berhasil!",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Email sudah terdaftar"
}
```

### POST /api.php/login.php

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login berhasil!",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Password salah"
}
```

## 🛠️ Testing dengan Postman/cURL

### Register dengan cURL
```bash
curl -X POST http://localhost/project/api.php/register.php \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "test123456",
    "confirm_password": "test123456"
  }'
```

### Login dengan cURL
```bash
curl -X POST http://localhost/project/api.php/login.php \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123456"
  }'
```

## 📝 LocalStorage vs Database

**Saat Testing (Frontend Only):**
- Data user disimpan di localStorage
- Tidak perlu database
- Data hilang saat clear browser

**Saat Production (Dengan Backend):**
- Data user disimpan di database MySQL
- API.php handle registrasi/login
- Data persistent dan aman

## 🔄 Integrasi Backend ke Frontend

Untuk menggunakan backend database, edit di `main.js`:

### Current (localStorage only):
```javascript
function submitAuth(type){
  // ... simpan ke localStorage
  users.push({mail:mail,pass:pass,user:user});
  saveData();
}
```

### Dengan Backend:
```javascript
async function submitAuth(type){
  const response = await fetch('api.php/register.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      username: username,
      email: email,
      password: password,
      confirm_password: confirm_password
    })
  });
  const result = await response.json();
  if(result.success){
    currentUser = {mail: result.user.email, user: result.user.username};
    updateUserMenu();
  }
}
```

## ✅ Checklist Setup

- [ ] Database MySQL sudah dibuat
- [ ] File database.sql sudah di-import
- [ ] File api.php sudah di-konfigurasi
- [ ] Files di-upload ke web server
- [ ] Test registrasi
- [ ] Test login
- [ ] Check data di database

---

**Untuk bantuan lebih lanjut, lihat README.md**
