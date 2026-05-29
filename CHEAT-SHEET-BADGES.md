# 📝 CHEAT SHEET: Best Seller & New Menu Badges

## ⚡ Quick Commands

### 1. Run Migration
```bash
mysql -u root -p restoran_mizuka < server/migration-add-badges.sql
```

### 2. Restart Server
```bash
cd server
npm start
```

### 3. Check Database
```sql
USE restoran_mizuka;
DESCRIBE menus;
SELECT * FROM menus WHERE is_best_seller = 1 OR is_new = 1;
```

---

## 🔌 API Endpoints

### Toggle Best Seller
```
PATCH /api/admin/menus/:id/toggle-bestseller
Authorization: Bearer <token>
```

### Toggle New Menu
```
PATCH /api/admin/menus/:id/toggle-new
Authorization: Bearer <token>
```

---

## 💻 Code Snippets

### JavaScript - Toggle Best Seller
```javascript
async function toggleBestSeller(menuId) {
  const response = await apiRequest(
    `${API_ENDPOINTS.ADMIN_MENUS}/${menuId}/toggle-bestseller`,
    { method: 'PATCH' }
  );
  const result = await response.json();
  if (result.success) {
    showCustomAlert('Status best seller berhasil diubah', 'success');
    loadMenus();
  }
}
```

### SQL - Manual Toggle
```sql
-- Set best seller
UPDATE menus SET is_best_seller = 1 WHERE id = 1;

-- Unset best seller
UPDATE menus SET is_best_seller = 0 WHERE id = 1;

-- Set new menu
UPDATE menus SET is_new = 1 WHERE id = 2;

-- Get all best sellers
SELECT * FROM menus WHERE is_best_seller = 1;

-- Get all new menus
SELECT * FROM menus WHERE is_new = 1;
```

---

## 🎨 Badge HTML

### Best Seller Badge
```html
<span class="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-full font-extrabold text-[9px] uppercase tracking-widest shadow-lg">
  🔥 Best Seller
</span>
```

### New Menu Badge
```html
<span class="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1.5 rounded-full font-extrabold text-[9px] uppercase tracking-widest shadow-lg">
  ✨ New
</span>
```

---

## 🔍 Troubleshooting

### Checkbox tidak muncul?
```bash
# Clear cache
Ctrl + Shift + Delete

# Hard refresh
Ctrl + F5
```

### Badge tidak muncul?
```sql
-- Check database
SELECT id, name, is_best_seller, is_new FROM menus;
```

### Migration error?
```sql
-- Drop columns if exists
ALTER TABLE menus DROP COLUMN IF EXISTS is_best_seller;
ALTER TABLE menus DROP COLUMN IF EXISTS is_new;

-- Run migration again
```

---

## 📊 Database Queries

### Get Statistics
```sql
-- Count best sellers
SELECT COUNT(*) FROM menus WHERE is_best_seller = 1;

-- Count new menus
SELECT COUNT(*) FROM menus WHERE is_new = 1;

-- Get menus with badges
SELECT name, is_best_seller, is_new 
FROM menus 
WHERE is_best_seller = 1 OR is_new = 1;
```

### Bulk Operations
```sql
-- Set multiple best sellers
UPDATE menus SET is_best_seller = 1 WHERE id IN (1, 2, 3);

-- Clear all best sellers
UPDATE menus SET is_best_seller = 0;

-- Clear all new badges
UPDATE menus SET is_new = 0;
```

---

## 🎯 Subcategory Options

```javascript
const drinkSubcategories = [
  'Susu Murni',
  'Milk Based',
  'Coffee',
  'Tea',
  'Yakult',
  'Boba'
];
```

---

## 📱 Testing URLs

```
Admin: http://localhost:3000/pages/admin.html
Menu:  http://localhost:3000/pages/menu.html
```

---

## 🔐 Default Credentials

```
Admin:
Email: admin@mizuka.com
Password: admin123
```

---

## 📋 Checklist

- [ ] Migration executed
- [ ] Server restarted
- [ ] Cache cleared
- [ ] Admin tested
- [ ] Customer tested
- [ ] Mobile tested

---

**Quick Reference - Keep this handy! 📌**
