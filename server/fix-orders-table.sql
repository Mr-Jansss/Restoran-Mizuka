-- Fix orders table untuk mengatasi error dan update ke sistem baru
USE restoran_mizuka;

-- Backup existing orders (optional but recommended)
CREATE TABLE IF NOT EXISTS orders_backup_20260523 AS SELECT * FROM orders;

-- Alter table to add default values
ALTER TABLE orders 
  MODIFY COLUMN total_price DECIMAL(10,2) DEFAULT 0,
  MODIFY COLUMN payment_method VARCHAR(50) DEFAULT 'cash',
  MODIFY COLUMN payment_status VARCHAR(50) DEFAULT 'pending',
  MODIFY COLUMN status VARCHAR(50) DEFAULT 'baru',
  MODIFY COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  MODIFY COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Update existing NULL values
UPDATE orders SET total_price = 0 WHERE total_price IS NULL;
UPDATE orders SET payment_method = 'cash' WHERE payment_method IS NULL;
UPDATE orders SET payment_status = 'pending' WHERE payment_status IS NULL;
UPDATE orders SET status = 'baru' WHERE status IS NULL;

SELECT 'Orders table fixed successfully!' as status;
SELECT 'Note: Old order tokens will remain as 6-digit numbers.' as note;
SELECT 'New orders will use format A12, B13, etc.' as note2;
