-- ============================================
-- MIGRATION: Add Best Seller & New Menu Badges
-- Date: 2026-05-29
-- ============================================

USE restoran_mizuka;

-- Tambah kolom is_best_seller dan is_new untuk badges
ALTER TABLE menus 
ADD COLUMN is_best_seller TINYINT(1) DEFAULT 0 AFTER is_available,
ADD COLUMN is_new TINYINT(1) DEFAULT 0 AFTER is_best_seller;

-- Update existing menus (optional - set default values)
UPDATE menus SET is_best_seller = 0, is_new = 0 WHERE is_best_seller IS NULL OR is_new IS NULL;

-- Tambah index untuk performa query
CREATE INDEX idx_best_seller ON menus(is_best_seller);
CREATE INDEX idx_new_menu ON menus(is_new);

-- Contoh: Set beberapa menu sebagai best seller (optional)
-- UPDATE menus SET is_best_seller = 1 WHERE id IN (27, 28);

-- Contoh: Set beberapa menu sebagai new (optional)
-- UPDATE menus SET is_new = 1 WHERE id = 28;

SELECT 'Migration completed successfully!' as status;
