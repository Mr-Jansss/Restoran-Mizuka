-- Setup Database Restoran Mizuka
-- Jalankan script ini di MySQL

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS restoran_mizuka;
USE restoran_mizuka;

-- 2. Create Tables

-- Tabel Users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role ENUM('admin', 'pramusaji', 'koki') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel Menus
CREATE TABLE IF NOT EXISTS menus (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  image_url VARCHAR(500),
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_available (is_available)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel Orders
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_token VARCHAR(100) NOT NULL UNIQUE,
  table_number INT NOT NULL,
  status ENUM('baru', 'dikonfirmasi', 'dimasak', 'siap', 'dibatalkan') DEFAULT 'baru',
  total_price DECIMAL(10, 2) DEFAULT 0,
  payment_method ENUM('cash', 'qris') DEFAULT 'cash',
  payment_proof VARCHAR(500) NULL,
  payment_status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_token (order_token),
  INDEX idx_status (status),
  INDEX idx_created (created_at),
  INDEX idx_payment_method (payment_method),
  INDEX idx_payment_status (payment_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel Order Items
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  menu_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (menu_id) REFERENCES menus(id) ON DELETE RESTRICT,
  INDEX idx_order (order_id),
  INDEX idx_menu (menu_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Insert Admin User (gunakan hash yang sudah digenerate)
INSERT INTO users (email, password, name, role) VALUES
('admin@mizuka.com', '$2a$10$ljEq54AZ6f1P5/rZQvlNnOfbAcaBjKWD91Dgi7PjCc7setz9KkdU6', 'Admin Mizuka', 'admin');

-- 4. Insert Sample Menus
INSERT INTO menus (name, description, price, category, is_available) VALUES
('Nasi Goreng Spesial', 'Nasi goreng dengan telur, ayam, dan sayuran segar', 25000, 'Makanan Utama', TRUE),
('Mie Goreng', 'Mie goreng dengan topping ayam dan sayuran', 22000, 'Makanan Utama', TRUE),
('Ayam Bakar', 'Ayam bakar dengan bumbu khas restoran', 30000, 'Makanan Utama', TRUE),
('Soto Ayam', 'Soto ayam dengan kuah kuning yang gurih', 20000, 'Makanan Utama', TRUE),
('Nasi Uduk', 'Nasi uduk dengan lauk lengkap', 18000, 'Makanan Utama', TRUE),
('Gado-Gado', 'Sayuran segar dengan bumbu kacang', 15000, 'Makanan Utama', TRUE),
('Es Teh Manis', 'Teh manis dingin yang segar', 5000, 'Minuman', TRUE),
('Es Jeruk', 'Jeruk peras segar tanpa gula tambahan', 8000, 'Minuman', TRUE),
('Jus Alpukat', 'Jus alpukat segar dengan susu', 12000, 'Minuman', TRUE),
('Es Campur', 'Es campur dengan berbagai topping', 15000, 'Minuman', TRUE),
('Kopi Hitam', 'Kopi hitam original', 10000, 'Minuman', TRUE),
('Pisang Goreng', 'Pisang goreng crispy dengan meses', 10000, 'Makanan Ringan', TRUE),
('Tahu Isi', 'Tahu isi dengan sayuran', 8000, 'Makanan Ringan', TRUE),
('Bakwan Jagung', 'Bakwan jagung renyah', 7000, 'Makanan Ringan', TRUE),
('Es Krim Vanilla', 'Es krim vanilla premium', 12000, 'Dessert', TRUE),
('Puding Coklat', 'Puding coklat lembut', 10000, 'Dessert', TRUE);

-- 5. Verification
SELECT 'Database setup completed!' as status;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_menus FROM menus;
