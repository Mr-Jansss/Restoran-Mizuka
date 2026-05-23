-- Migration: Add subcategory column to menus table
-- Run this on existing database to add subcategory support

USE restoran_mizuka;

-- Add subcategory column
ALTER TABLE menus ADD COLUMN subcategory VARCHAR(100) AFTER category;

-- Update existing data to new categories
-- Convert old categories to new structure
UPDATE menus SET category = 'Rice Bowl', subcategory = NULL WHERE category = 'Makanan Utama';
UPDATE menus SET category = 'Snack', subcategory = NULL WHERE category = 'Makanan Ringan';
UPDATE menus SET category = 'Toast', subcategory = NULL WHERE category = 'Dessert';

-- Note: For drinks, you'll need to manually set subcategory based on the drink type
-- Example:
-- UPDATE menus SET category = 'Minuman', subcategory = 'Coffee' WHERE name LIKE '%kopi%' OR name LIKE '%coffee%';
-- UPDATE menus SET category = 'Minuman', subcategory = 'Tea' WHERE name LIKE '%teh%' OR name LIKE '%tea%';
-- UPDATE menus SET category = 'Minuman', subcategory = 'Milk Based' WHERE name LIKE '%milk%' OR name LIKE '%susu%';
-- etc.

SELECT 'Migration completed successfully!' as status;
