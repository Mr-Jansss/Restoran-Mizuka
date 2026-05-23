-- =========================
-- SETUP DATABASE BARU DENGAN KATEGORI UPDATED
-- =========================
CREATE DATABASE IF NOT EXISTS restoran_mizuka;
USE restoran_mizuka;

-- =========================
-- TABLE: menus
-- =========================
DROP TABLE IF EXISTS menus;
CREATE TABLE menus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    subcategory VARCHAR(100) DEFAULT NULL,
    image_url TEXT,
    is_available TINYINT(1) DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample data dengan kategori baru
INSERT INTO menus (name, description, price, category, subcategory, image_url, is_available) VALUES
-- Rice Bowl
('Nasi Goreng Special', 'Nasi goreng dengan telur, ayam, dan sayuran', 25000.00, 'Rice Bowl', NULL, NULL, 1),
('Nasi Ayam Teriyaki', 'Nasi dengan ayam teriyaki dan sayuran', 28000.00, 'Rice Bowl', NULL, NULL, 1),

-- Burger
('Beef Burger', 'Burger daging sapi dengan keju dan sayuran', 35000.00, 'Burger', NULL, NULL, 1),
('Chicken Burger', 'Burger ayam crispy dengan saus spesial', 32000.00, 'Burger', NULL, NULL, 1),

-- Ramen
('Shoyu Ramen', 'Ramen kuah kecap dengan telur dan chashu', 38000.00, 'Ramen', NULL, NULL, 1),
('Miso Ramen', 'Ramen kuah miso dengan sayuran', 40000.00, 'Ramen', NULL, NULL, 1),

-- Yamie
('Yamie Ayam', 'Mie yamie dengan topping ayam', 22000.00, 'Yamie', NULL, NULL, 1),
('Yamie Seafood', 'Mie yamie dengan seafood', 28000.00, 'Yamie', NULL, NULL, 1),

-- Dimsum
('Siomay Ayam', 'Dimsum siomay isi ayam (4 pcs)', 18000.00, 'Dimsum', NULL, NULL, 1),
('Hakao Udang', 'Dimsum hakao isi udang (4 pcs)', 20000.00, 'Dimsum', NULL, NULL, 1),

-- Snack
('French Fries', 'Kentang goreng crispy', 15000.00, 'Snack', NULL, NULL, 1),
('Chicken Wings', 'Sayap ayam goreng (5 pcs)', 25000.00, 'Snack', NULL, NULL, 1),

-- Toast
('Honey Toast', 'Roti panggang dengan madu dan butter', 18000.00, 'Toast', NULL, NULL, 1),
('Garlic Toast', 'Roti panggang bawang putih', 15000.00, 'Toast', NULL, NULL, 1),

-- Minuman - Coffee
('Espresso', 'Kopi espresso single shot', 15000.00, 'Minuman', 'Coffee', NULL, 1),
('Cappuccino', 'Kopi cappuccino dengan foam susu', 22000.00, 'Minuman', 'Coffee', NULL, 1),
('Caffe Latte', 'Kopi latte dengan susu', 24000.00, 'Minuman', 'Coffee', NULL, 1),

-- Minuman - Tea
('Green Tea', 'Teh hijau hangat', 12000.00, 'Minuman', 'Tea', NULL, 1),
('Lemon Tea', 'Teh lemon segar', 15000.00, 'Minuman', 'Tea', NULL, 1),

-- Minuman - Milk Based
('Chocolate Milk', 'Susu coklat dingin', 18000.00, 'Minuman', 'Milk Based', NULL, 1),
('Strawberry Milk', 'Susu strawberry', 18000.00, 'Minuman', 'Milk Based', NULL, 1),

-- Minuman - Susu Murni
('Fresh Milk', 'Susu segar murni', 15000.00, 'Minuman', 'Susu Murni', NULL, 1),

-- Minuman - Yakult
('Yakult Original', 'Yakult original dingin', 10000.00, 'Minuman', 'Yakult', NULL, 1),
('Yakult Mix Fruit', 'Yakult mix dengan buah', 15000.00, 'Minuman', 'Yakult', NULL, 1),

-- Minuman - Boba
('Brown Sugar Boba', 'Boba dengan brown sugar', 22000.00, 'Minuman', 'Boba', NULL, 1),
('Taro Boba', 'Boba rasa taro', 24000.00, 'Minuman', 'Boba', NULL, 1),

-- Minuman - Squash
('Orange Squash', 'Squash jeruk segar', 15000.00, 'Minuman', 'Squash', NULL, 1),
('Lemon Squash', 'Squash lemon segar', 15000.00, 'Minuman', 'Squash', NULL, 1);

-- =========================
-- TABLE: orders
-- =========================
DROP TABLE IF EXISTS orders;
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_token VARCHAR(50) UNIQUE NOT NULL,
    table_number INT NOT NULL,
    status VARCHAR(50) DEFAULT 'baru',
    total_price DECIMAL(10,2) DEFAULT 0,
    payment_method VARCHAR(50) DEFAULT 'cash',
    payment_proof TEXT,
    payment_status VARCHAR(50) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =========================
-- TABLE: order_items
-- =========================
DROP TABLE IF EXISTS order_items;
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    menu_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_id) REFERENCES menus(id)
);

-- =========================
-- TABLE: users
-- =========================
DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Default users (password: admin123, pramusaji123, koki123)
INSERT INTO users (email, password, name, role) VALUES
('admin@mizuka.com', '$2a$10$5oMLpj0QtmSR/zSx9N9VM.VOwJWDvYzQlLJhJ6q4RxohFdbFrs1Za', 'Admin Mizuka', 'admin'),
('pramusaji@mizuka.com', '$2a$10$/H1je.DhtL.Ft1fvusgm2.vAzN2npiTVCYwnovgThZlytJcvMktJm', 'Pramusaji 1', 'pramusaji'),
('koki@mizuka.com', '$2a$10$0i9Eurcz40KUx0VAlBvJlOyhIXHuanOKpnM5ka.mBUsZBuToOl2Na', 'Koki 1', 'koki');

-- =========================
-- TABLE: settings (untuk QRIS)
-- =========================
DROP TABLE IF EXISTS settings;
CREATE TABLE settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO settings (setting_key, setting_value) VALUES
('qris_image', NULL);

SELECT 'Database setup completed successfully!' as status;
SELECT 'Default login credentials:' as info;
SELECT 'Admin: admin@mizuka.com / admin123' as admin_login;
SELECT 'Pramusaji: pramusaji@mizuka.com / pramusaji123' as pramusaji_login;
SELECT 'Koki: koki@mizuka.com / koki123' as koki_login;
