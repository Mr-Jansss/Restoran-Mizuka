-- =========================
-- DATABASE: restoran_mizuka
-- =========================
CREATE DATABASE IF NOT EXISTS restoran_mizuka;
USE restoran_mizuka;

-- =========================
-- TABLE: menus
-- =========================
DROP TABLE IF EXISTS menus;
CREATE TABLE menus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    description TEXT,
    price DECIMAL(10,2),
    category VARCHAR(100),
    subcategory VARCHAR(100),
    image_url TEXT,
    is_available TINYINT(1),
    created_at DATETIME,
    updated_at DATETIME
);

INSERT INTO menus VALUES
(27, 'nasi goreng mas jansen', 'nasi goreng terenak di dunia', 15000.00, 'Rice Bowl', NULL, '/uploads/menus/menu-1779345592296-487241180.webp', 1, '2026-05-21 15:39:52', '2026-05-21 16:01:03'),
(28, 'nasi goreng mba kisna', 'oks', 15000.00, 'Rice Bowl', NULL, '/uploads/menus/menu-1779345655677-321812688.webp', 1, '2026-05-21 15:40:56', '2026-05-21 15:40:56');

-- =========================
-- TABLE: orders
-- =========================
DROP TABLE IF EXISTS orders;
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_token VARCHAR(50) NOT NULL UNIQUE,
    table_number INT NOT NULL,
    customer_location TEXT,
    customer_latitude DECIMAL(10,8),
    customer_longitude DECIMAL(11,8),
    status VARCHAR(50) DEFAULT 'baru',
    total_price DECIMAL(10,2) DEFAULT 0,
    payment_method VARCHAR(50) DEFAULT 'cash',
    payment_proof TEXT,
    payment_status VARCHAR(50) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_order_token (order_token),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

INSERT INTO orders VALUES
(1,'631814',1,'siap',22000.00,'cash',NULL,'pending','2026-05-21 01:33:54','2026-05-21 12:35:34'),
(2,'925910',12,'siap',22000.00,'cash',NULL,'pending','2026-05-21 01:38:35','2026-05-21 12:35:36'),
(3,'403944',10,'siap',44000.00,'cash',NULL,'pending','2026-05-21 01:56:15','2026-05-21 12:35:37'),
(4,'813756',10,'dibatalkan',22000.00,'cash',NULL,'pending','2026-05-21 02:02:48','2026-05-21 12:34:16'),
(5,'521133',12,'dibatalkan',22000.00,'cash',NULL,'pending','2026-05-21 02:13:40','2026-05-21 12:34:17'),
(6,'858884',12,'dibatalkan',23000.00,'cash',NULL,'pending','2026-05-21 02:14:51','2026-05-21 12:34:20'),
(7,'676185',12,'dibatalkan',22000.00,'cash',NULL,'pending','2026-05-21 02:24:12','2026-05-21 12:34:22'),
(8,'568316',12,'dibatalkan',22000.00,'cash',NULL,'verified','2026-05-21 02:30:12','2026-05-21 12:34:23'),
(9,'851131',10,'dibatalkan',110000.00,'qris','/uploads/payment-proofs/payment-1779334274751-247245180.jpeg','verified','2026-05-21 12:30:42','2026-05-21 12:55:53'),
(10,'395816',1,'siap',22000.00,'qris','/uploads/payment-proofs/payment-1779334974433-266417883.jpg','verified','2026-05-21 12:42:29','2026-05-21 13:15:12'),
(11,'475087',2,'siap',29000.00,'qris','/uploads/payment-proofs/payment-1779337710402-499876603.png','verified','2026-05-21 13:28:13','2026-05-21 13:36:09'),
(12,'307409',9,'siap',28000.00,'cash',NULL,'verified','2026-05-21 13:49:16','2026-05-21 13:50:50'),
(13,'266811',9,'siap',22000.00,'qris','/uploads/payment-proofs/payment-1779340553099-418440997.png','verified','2026-05-21 14:15:33','2026-05-21 14:17:30'),
(14,'268170',10,'baru',30000.00,'qris','/uploads/payment-proofs/payment-1779347149757-851707215.png','pending','2026-05-21 16:03:51','2026-05-21 16:05:51'),
(15,'297392',1,'baru',15000.00,'qris',NULL,'pending','2026-05-21 16:08:23','2026-05-21 16:08:23'),
(16,'436671',13,'baru',15000.00,'qris',NULL,'pending','2026-05-21 16:11:53','2026-05-21 16:11:53'),
(17,'965744',1,'dikonfirmasi',30000.00,'cash',NULL,'verified','2026-05-21 16:16:59','2026-05-21 16:18:26');

-- =========================
-- TABLE: order_items
-- =========================
DROP TABLE IF EXISTS order_items;
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    menu_id INT,
    quantity INT,
    price DECIMAL(10,2),
    subtotal DECIMAL(10,2),
    notes TEXT,
    created_at DATETIME
);

INSERT INTO order_items VALUES
(29,14,27,1,15000.00,15000.00,NULL,'2026-05-21 16:03:51'),
(30,14,28,1,15000.00,15000.00,NULL,'2026-05-21 16:03:51'),
(31,15,27,1,15000.00,15000.00,NULL,'2026-05-21 16:08:23'),
(32,16,27,1,15000.00,15000.00,NULL,'2026-05-21 16:11:53'),
(33,17,27,1,15000.00,15000.00,NULL,'2026-05-21 16:16:59'),
(34,17,28,1,15000.00,15000.00,NULL,'2026-05-21 16:16:59');

-- =========================
-- TABLE: users
-- =========================
DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255),
    password TEXT,
    name VARCHAR(255),
    role VARCHAR(50),
    created_at DATETIME
);

INSERT INTO users VALUES
(1,'admin@mizuka.com','$2a$10$5oMLpj0QtmSR/zSx9N9VM.VOwJWDvYzQlLJhJ6q4RxohFdbFrs1Za','Admin Mizuka','admin','2026-05-20 22:55:31'),
(2,'pramusaji@mizuka.com','$2a$10$/H1je.DhtL.Ft1fvusgm2.vAzN2npiTVCYwnovgThZlytJcvMktJm','Pramusaji 1','pramusaji','2026-05-20 22:55:31'),
(3,'koki@mizuka.com','$2a$10$0i9Eurcz40KUx0VAlBvJlOyhIXHuanOKpnM5ka.mBUsZBuToOl2Na','Koki 1','koki','2026-05-20 22:55:31');