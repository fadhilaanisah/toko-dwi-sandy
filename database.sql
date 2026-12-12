-- DATABASE TOKO DWI SANDY
-- SQL Script untuk menyimpan akun pengguna

CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  price INT NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  user_id INT NOT NULL,
  total_price INT NOT NULL,
  payment_method VARCHAR(50),
  status VARCHAR(50) DEFAULT 'processing',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS favorites (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Insert sample products
INSERT INTO products (name, price, stock, category, description, image_url) VALUES
-- Kebutuhan Harian
('Beras', 60000, 50, 'Kebutuhan Harian', 'Beras berkualitas premium, putih bersih, cocok untuk nasi putih.', 'https://picsum.photos/400?1'),
('Gula', 15000, 30, 'Kebutuhan Harian', 'Gula pasir putih halus, kemasan 1kg.', 'https://picsum.photos/400?2'),
('Minyak', 20000, 25, 'Kebutuhan Harian', 'Minyak goreng murni, kemasan 1 liter.', 'https://picsum.photos/400?3'),
('Telur', 27000, 15, 'Kebutuhan Harian', 'Telur ayam segar, isi 10 butir.', 'https://picsum.photos/400?4'),
('Garam', 5000, 40, 'Kebutuhan Harian', 'Garam dapur putih halus, kemasan 250g.', 'https://picsum.photos/400?5'),

-- Makanan Ringan
('Chitato', 10000, 20, 'Makanan Ringan', 'Snack keripik kentang dengan rasa barbeque.', 'https://picsum.photos/400?6'),
('Wafer', 8000, 35, 'Makanan Ringan', 'Wafer coklat lezat dengan filling kental.', 'https://picsum.photos/400?7'),
('Biskuit', 12000, 28, 'Makanan Ringan', 'Biskuit gandum untuk camilan sehat.', 'https://picsum.photos/400?8'),
('Permen', 5000, 50, 'Makanan Ringan', 'Permen keras berbagai rasa, isi 100g.', 'https://picsum.photos/400?9'),
('Coklat', 15000, 18, 'Makanan Ringan', 'Coklat premium isi kacang mete.', 'https://picsum.photos/400?10'),

-- Rumah Tangga
('Sabun Cuci', 12000, 22, 'Rumah Tangga', 'Sabun cuci piring cair dengan busa banyak.', 'https://picsum.photos/400?11'),
('Sapu', 25000, 10, 'Rumah Tangga', 'Sapu ijuk kuat dan tahan lama.', 'https://picsum.photos/400?12'),
('Pel', 30000, 8, 'Rumah Tangga', 'Pel lantai dengan bulu halus dan kain sekali pakai.', 'https://picsum.photos/400?13'),
('Tissue', 9000, 45, 'Rumah Tangga', 'Tissue gulung lembut, isi 2 roll.', 'https://picsum.photos/400?14'),
('Sikat', 7000, 30, 'Rumah Tangga', 'Sikat pembersih dengan pegangan plastik.', 'https://picsum.photos/400?15'),

-- Perawatan
('Shampoo', 20000, 15, 'Perawatan', 'Shampoo anti ketombe dengan aroma segar.', 'https://picsum.photos/400?16'),
('Sabun Mandi', 8000, 40, 'Perawatan', 'Sabun mandi batang dengan ekstrak buah.', 'https://picsum.photos/400?17'),
('Pasta Gigi', 9000, 35, 'Perawatan', 'Pasta gigi pencerah dengan fluoride.', 'https://picsum.photos/400?18'),
('Lotion', 25000, 12, 'Perawatan', 'Lotion tubuh pelembab untuk kulit kering.', 'https://picsum.photos/400?19'),
('Masker', 15000, 20, 'Perawatan', 'Masker wajah pemutih dengan beras dan madu.', 'https://picsum.photos/400?20'),

-- Lainnya
('Pulsa', 50000, 100, 'Lainnya', 'Voucher pulsa digital untuk semua operator.', 'https://picsum.photos/400?21'),
('Gas', 18000, 5, 'Lainnya', 'Gas elpiji kemasan 3kg.', 'https://picsum.photos/400?22'),
('Air Galon', 20000, 12, 'Lainnya', 'Air mineral galon 19 liter.', 'https://picsum.photos/400?23'),
('Es Batu', 5000, 25, 'Lainnya', 'Es batu per kg, segar dari pabrik.', 'https://picsum.photos/400?24'),
('Korek', 3000, 60, 'Lainnya', 'Korek api dan korek gas praktis.', 'https://picsum.photos/400?25');
