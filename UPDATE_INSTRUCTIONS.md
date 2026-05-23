# 🔄 Instruksi Update Kategori Menu

## 📋 Ringkasan Perubahan

Sistem kategori menu telah diperbarui dengan struktur yang lebih detail dan spesifik:

**Kategori Lama:**
- Makanan Utama
- Makanan Ringan
- Minuman
- Dessert

**Kategori Baru:**
1. Rice Bowl
2. Burger
3. Ramen
4. Yamie
5. Dimsum
6. Snack
7. Toast
8. Minuman (dengan 7 sub-kategori):
   - Susu Murni
   - Milk Based
   - Coffee
   - Tea
   - Yakult
   - Boba
   - Squash

## 🚀 Cara Update

### Opsi 1: Database Baru (Fresh Install)

Jika Anda ingin memulai dari awal dengan data sample:

```bash
# Masuk ke folder server
cd server

# Jalankan setup database baru
mysql -u root -p < setup-database-new.sql
```

### Opsi 2: Migrasi Database yang Sudah Ada

Jika Anda sudah memiliki data dan ingin mempertahankannya:

```bash
# 1. Backup database terlebih dahulu
mysqldump -u root -p restoran_mizuka > backup_restoran_mizuka.sql

# 2. Jalankan script migrasi
mysql -u root -p restoran_mizuka < migration-add-subcategory.sql

# 3. Update kategori menu yang sudah ada secara manual
```

### Update Manual Kategori Existing

Setelah menjalankan migrasi, Anda perlu mengupdate kategori menu yang sudah ada:

```sql
USE restoran_mizuka;

-- Update menu makanan utama ke kategori yang sesuai
UPDATE menus SET category = 'Rice Bowl' WHERE name LIKE '%nasi%' OR name LIKE '%rice%';
UPDATE menus SET category = 'Burger' WHERE name LIKE '%burger%';
UPDATE menus SET category = 'Ramen' WHERE name LIKE '%ramen%';
UPDATE menus SET category = 'Yamie' WHERE name LIKE '%yamie%' OR name LIKE '%mie%';
UPDATE menus SET category = 'Dimsum' WHERE name LIKE '%dimsum%' OR name LIKE '%siomay%';

-- Update snack
UPDATE menus SET category = 'Snack' WHERE category = 'Makanan Ringan';

-- Update toast/dessert
UPDATE menus SET category = 'Toast' WHERE category = 'Dessert';

-- Update minuman dengan sub-kategori
UPDATE menus SET category = 'Minuman', subcategory = 'Coffee' 
WHERE category = 'Minuman' AND (name LIKE '%kopi%' OR name LIKE '%coffee%' OR name LIKE '%espresso%' OR name LIKE '%latte%' OR name LIKE '%cappuccino%');

UPDATE menus SET category = 'Minuman', subcategory = 'Tea' 
WHERE category = 'Minuman' AND (name LIKE '%teh%' OR name LIKE '%tea%');

UPDATE menus SET category = 'Minuman', subcategory = 'Milk Based' 
WHERE category = 'Minuman' AND (name LIKE '%milk%' OR name LIKE '%susu coklat%' OR name LIKE '%chocolate%');

UPDATE menus SET category = 'Minuman', subcategory = 'Susu Murni' 
WHERE category = 'Minuman' AND name LIKE '%susu murni%';

UPDATE menus SET category = 'Minuman', subcategory = 'Yakult' 
WHERE category = 'Minuman' AND name LIKE '%yakult%';

UPDATE menus SET category = 'Minuman', subcategory = 'Boba' 
WHERE category = 'Minuman' AND name LIKE '%boba%';

UPDATE menus SET category = 'Minuman', subcategory = 'Squash' 
WHERE category = 'Minuman' AND name LIKE '%squash%';

-- Cek hasil update
SELECT id, name, category, subcategory FROM menus ORDER BY category, subcategory, name;
```

## 🧪 Testing

Setelah update, lakukan testing berikut:

### 1. Test Backend
```bash
cd server
npm start
```

Pastikan server berjalan tanpa error.

### 2. Test Admin Panel

1. Buka browser: `http://localhost:3000/client/pages/login.html`
2. Login sebagai admin: `admin@mizuka.com` / `admin123`
3. Coba tambah menu baru:
   - Pilih kategori "Rice Bowl" → Tidak ada subcategory
   - Pilih kategori "Minuman" → Muncul dropdown subcategory
   - Pilih subcategory "Coffee"
   - Submit form
4. Cek tabel menu, pastikan kategori dan subcategory muncul dengan benar

### 3. Test Customer Menu Page

1. Buka: `http://localhost:3000/client/pages/menu.html`
2. Test filter kategori:
   - Klik "Rice Bowl" → Hanya menu rice bowl yang muncul
   - Klik "Minuman" → Semua minuman muncul
   - Klik "Semua" → Semua menu muncul
3. Cek badge kategori pada card menu:
   - Menu non-minuman: "Rice Bowl", "Burger", dll
   - Menu minuman: "Minuman - Coffee", "Minuman - Tea", dll

### 4. Test Waiter & Chef Pages

1. Login sebagai pramusaji: `pramusaji@mizuka.com` / `pramusaji123`
2. Cek apakah order bisa dibuat dan kategori menu tampil dengan benar
3. Login sebagai koki: `koki@mizuka.com` / `koki123`
4. Cek apakah order items tampil dengan kategori yang benar

## 📁 File yang Diubah

### Backend
- ✅ `server/database.sql` - Schema database updated
- ✅ `server/setup-database-new.sql` - Setup database baru dengan sample data
- ✅ `server/migration-add-subcategory.sql` - Script migrasi untuk database existing
- ✅ `server/src/services/menu.service.js` - Service layer updated
- ✅ `server/src/controllers/menu.controller.js` - Controller updated

### Frontend
- ✅ `client/pages/admin.html` - Form tambah menu updated
- ✅ `client/pages/menu.html` - Filter dan display menu updated

### Dokumentasi
- ✅ `CATEGORY_UPDATE_GUIDE.md` - Panduan lengkap
- ✅ `UPDATE_INSTRUCTIONS.md` - Instruksi update (file ini)

## ⚠️ Catatan Penting

1. **Backup Database**: Selalu backup database sebelum melakukan migrasi
2. **Sub-kategori Opsional**: Sub-kategori hanya wajib untuk kategori "Minuman"
3. **Kompatibilitas**: Update ini backward compatible, menu lama tetap bisa ditampilkan
4. **Filter**: Filter di customer page berdasarkan kategori utama, bukan sub-kategori

## 🔙 Rollback

Jika terjadi masalah dan ingin kembali ke versi lama:

```bash
# Restore dari backup
mysql -u root -p restoran_mizuka < backup_restoran_mizuka.sql
```

Atau manual:

```sql
-- Hapus kolom subcategory
ALTER TABLE menus DROP COLUMN subcategory;

-- Kembalikan kategori lama
UPDATE menus SET category = 'Makanan Utama' 
WHERE category IN ('Rice Bowl', 'Burger', 'Ramen', 'Yamie', 'Dimsum');

UPDATE menus SET category = 'Makanan Ringan' WHERE category = 'Snack';
UPDATE menus SET category = 'Dessert' WHERE category = 'Toast';
```

## 📞 Support

Jika ada masalah atau pertanyaan, silakan hubungi developer atau buat issue di repository.

---

**Update Date**: May 23, 2026
**Version**: 2.0.0
