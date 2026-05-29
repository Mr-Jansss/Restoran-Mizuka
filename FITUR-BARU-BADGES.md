# 🎉 FITUR BARU: BEST SELLER & NEW MENU BADGES

**Tanggal:** 29 Mei 2026  
**Versi:** 1.1.0

---

## 📋 RINGKASAN FITUR

Fitur baru yang ditambahkan ke sistem Restoran Mizuka:

1. **Best Seller Badge** 🔥 - Admin bisa menandai menu sebagai "Best Seller"
2. **New Menu Badge** ✨ - Admin bisa menandai menu sebagai "Menu Baru"
3. **Subcategory Minuman** - Tambah 6 jenis subcategory untuk kategori Minuman

---

## 🗄️ PERUBAHAN DATABASE

### Migration SQL

File: `server/migration-add-badges.sql`

```sql
-- Tambah kolom is_best_seller dan is_new
ALTER TABLE menus 
ADD COLUMN is_best_seller TINYINT(1) DEFAULT 0 AFTER is_available,
ADD COLUMN is_new TINYINT(1) DEFAULT 0 AFTER is_best_seller;

-- Tambah index untuk performa
CREATE INDEX idx_best_seller ON menus(is_best_seller);
CREATE INDEX idx_new_menu ON menus(is_new);
```

### Cara Menjalankan Migration

```bash
# Masuk ke MySQL
mysql -u root -p

# Jalankan migration
source server/migration-add-badges.sql
```

Atau via MySQL Workbench / phpMyAdmin:
1. Buka file `migration-add-badges.sql`
2. Copy semua SQL
3. Paste dan Execute di MySQL client

---

## 🔌 PERUBAHAN BACKEND

### 1. Service Layer (`menu.service.js`)

**Fungsi Baru:**

```javascript
async toggleBestSeller(menuId) {
  const [result] = await db.query(
    'UPDATE menus SET is_best_seller = NOT is_best_seller WHERE id = ?',
    [menuId]
  );
  return result.affectedRows > 0;
}

async toggleNewMenu(menuId) {
  const [result] = await db.query(
    'UPDATE menus SET is_new = NOT is_new WHERE id = ?',
    [menuId]
  );
  return result.affectedRows > 0;
}
```

**Query yang Diupdate:**
- `getAllMenus()` - Sekarang include `is_best_seller` dan `is_new`
- `getAvailableMenus()` - Sort by best seller dan new menu dulu
- `getMenuById()` - Include badge fields

### 2. Controller Layer (`menu.controller.js`)

**Endpoint Baru:**

```javascript
async toggleBestSeller(req, res) {
  // Toggle status best seller
}

async toggleNewMenu(req, res) {
  // Toggle status menu baru
}
```

### 3. Routes (`admin.routes.js`)

**API Endpoints Baru:**

```
PATCH /api/admin/menus/:id/toggle-bestseller
PATCH /api/admin/menus/:id/toggle-new
```

---

## 🎨 PERUBAHAN FRONTEND

### 1. Admin Page (`admin.html`)

#### Tabel Menu - Kolom Baru

```html
<th>🔥 Best</th>  <!-- Kolom Best Seller -->
<th>✨ New</th>   <!-- Kolom New Menu -->
```

#### Checkbox untuk Toggle

```html
<!-- Best Seller Checkbox -->
<input type="checkbox" 
  ${menu.is_best_seller ? 'checked' : ''} 
  onchange="toggleBestSeller(${menu.id})"
  class="w-5 h-5 text-orange-600 cursor-pointer"
  title="Tandai sebagai Best Seller">

<!-- New Menu Checkbox -->
<input type="checkbox" 
  ${menu.is_new ? 'checked' : ''} 
  onchange="toggleNewMenu(${menu.id})"
  class="w-5 h-5 text-green-600 cursor-pointer"
  title="Tandai sebagai Menu Baru">
```

#### JavaScript Functions

```javascript
async function toggleBestSeller(menuId) {
  // Call API untuk toggle best seller
  const response = await apiRequest(
    `${API_ENDPOINTS.ADMIN_MENUS}/${menuId}/toggle-bestseller`,
    { method: 'PATCH' }
  );
  // Reload menu list
}

async function toggleNewMenu(menuId) {
  // Call API untuk toggle new menu
  const response = await apiRequest(
    `${API_ENDPOINTS.ADMIN_MENUS}/${menuId}/toggle-new`,
    { method: 'PATCH' }
  );
  // Reload menu list
}
```

#### Subcategory Dropdown (Minuman)

```html
<select id="menuSubcategory">
  <option value="">-- Pilih Sub-Kategori --</option>
  <option value="Susu Murni">Susu Murni</option>
  <option value="Milk Based">Milk Based</option>
  <option value="Coffee">Coffee</option>
  <option value="Tea">Tea</option>
  <option value="Yakult">Yakult</option>
  <option value="Boba">Boba</option>
</select>
```

**Logic:**
- Dropdown muncul otomatis saat kategori "Minuman" dipilih
- Hidden untuk kategori lain

### 2. Menu Page (`menu.html`)

#### Badge Display

**Best Seller Badge:**
```html
<span class="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-full font-extrabold text-[9px] uppercase tracking-widest shadow-lg">
  🔥 Best Seller
</span>
```

**New Menu Badge:**
```html
<span class="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1.5 rounded-full font-extrabold text-[9px] uppercase tracking-widest shadow-lg">
  ✨ New
</span>
```

**Positioning:**
- Best Seller: `top-4 right-4`
- New Menu: `top-14 right-4` (jika ada best seller) atau `top-4 right-4` (jika tidak ada)

---

## 🎯 CARA MENGGUNAKAN

### Untuk Admin

#### 1. Menandai Menu sebagai Best Seller

1. Login sebagai Admin
2. Buka tab "Kelola Menu"
3. Pada tabel menu, lihat kolom "🔥 Best"
4. **Centang checkbox** untuk menandai sebagai Best Seller
5. **Uncheck** untuk menghapus status Best Seller
6. Perubahan langsung tersimpan ke database

#### 2. Menandai Menu sebagai New

1. Login sebagai Admin
2. Buka tab "Kelola Menu"
3. Pada tabel menu, lihat kolom "✨ New"
4. **Centang checkbox** untuk menandai sebagai Menu Baru
5. **Uncheck** untuk menghapus status Menu Baru
6. Perubahan langsung tersimpan ke database

#### 3. Menambah Menu Minuman dengan Subcategory

1. Login sebagai Admin
2. Buka tab "Kelola Menu"
3. Isi form "Tambah Menu Baru"
4. Pilih Kategori: **Minuman**
5. Dropdown "Sub-Kategori Minuman" akan muncul otomatis
6. Pilih salah satu:
   - Susu Murni
   - Milk Based
   - Coffee
   - Tea
   - Yakult
   - Boba
7. Klik "Tambah Menu"

### Untuk Pelanggan

#### Melihat Badge di Menu

1. Buka halaman Menu
2. Menu dengan badge akan terlihat:
   - **🔥 Best Seller** - Badge oranye-merah di pojok kanan atas
   - **✨ New** - Badge hijau di pojok kanan atas (di bawah best seller jika ada)
3. Badge membantu pelanggan memilih menu populer atau menu baru

---

## 🎨 DESIGN SYSTEM

### Badge Colors

**Best Seller:**
- Background: Gradient orange-red (`from-orange-500 to-red-500`)
- Text: White
- Icon: 🔥
- Shadow: Large

**New Menu:**
- Background: Gradient green-emerald (`from-green-500 to-emerald-500`)
- Text: White
- Icon: ✨
- Shadow: Large

### Checkbox Colors

**Best Seller Checkbox:**
- Checked color: Orange (`text-orange-600`)
- Focus ring: Orange (`focus:ring-orange-500`)

**New Menu Checkbox:**
- Checked color: Green (`text-green-600`)
- Focus ring: Green (`focus:ring-green-500`)

---

## 📊 DATABASE SCHEMA UPDATE

### Tabel `menus` - Kolom Baru

```sql
CREATE TABLE menus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    description TEXT,
    price DECIMAL(10,2),
    category VARCHAR(100),
    subcategory VARCHAR(100),
    image_url TEXT,
    is_available TINYINT(1),
    is_best_seller TINYINT(1) DEFAULT 0,  -- ✨ BARU
    is_new TINYINT(1) DEFAULT 0,          -- ✨ BARU
    created_at DATETIME,
    updated_at DATETIME,
    INDEX idx_best_seller (is_best_seller),  -- ✨ BARU
    INDEX idx_new_menu (is_new)              -- ✨ BARU
);
```

---

## 🔍 TESTING CHECKLIST

### Backend Testing

- [ ] Migration SQL berhasil dijalankan
- [ ] Kolom `is_best_seller` dan `is_new` ada di tabel `menus`
- [ ] Index `idx_best_seller` dan `idx_new_menu` terbuat
- [ ] API `PATCH /api/admin/menus/:id/toggle-bestseller` berfungsi
- [ ] API `PATCH /api/admin/menus/:id/toggle-new` berfungsi
- [ ] Query `getAvailableMenus()` sort by best seller & new

### Frontend Testing - Admin

- [ ] Kolom "🔥 Best" dan "✨ New" muncul di tabel menu
- [ ] Checkbox best seller bisa dicentang/uncheck
- [ ] Checkbox new menu bisa dicentang/uncheck
- [ ] Alert sukses muncul saat toggle
- [ ] Data tersimpan ke database
- [ ] Subcategory dropdown muncul saat pilih "Minuman"
- [ ] Subcategory dropdown hidden untuk kategori lain
- [ ] Menu dengan subcategory tersimpan dengan benar

### Frontend Testing - Customer

- [ ] Badge "🔥 Best Seller" muncul di menu yang ditandai
- [ ] Badge "✨ New" muncul di menu yang ditandai
- [ ] Badge positioning benar (tidak overlap)
- [ ] Badge responsive di mobile
- [ ] Subcategory ditampilkan di card menu (contoh: "Minuman - Coffee")

---

## 🚀 DEPLOYMENT STEPS

### 1. Backup Database

```bash
mysqldump -u root -p restoran_mizuka > backup_before_badges.sql
```

### 2. Run Migration

```bash
mysql -u root -p restoran_mizuka < server/migration-add-badges.sql
```

### 3. Restart Server

```bash
cd server
npm start
```

### 4. Clear Browser Cache

- Tekan `Ctrl + Shift + Delete`
- Clear cache & cookies
- Atau hard refresh: `Ctrl + F5`

### 5. Test Fitur

- Login sebagai admin
- Test toggle best seller
- Test toggle new menu
- Test tambah menu minuman dengan subcategory
- Buka halaman menu sebagai customer
- Verify badge muncul dengan benar

---

## 📝 NOTES

### Best Practices

1. **Jangan terlalu banyak Best Seller**
   - Maksimal 3-5 menu saja
   - Pilih yang benar-benar laris

2. **Update New Menu secara berkala**
   - Uncheck menu lama yang sudah tidak "new"
   - Check menu baru yang baru ditambahkan
   - Rekomendasi: Menu "new" maksimal 2 minggu

3. **Subcategory Minuman**
   - Gunakan subcategory untuk memudahkan customer
   - Konsisten dengan naming (Coffee, Tea, dll)

### Troubleshooting

**Problem:** Checkbox tidak berfungsi
- **Solution:** Clear browser cache, hard refresh

**Problem:** Badge tidak muncul di customer view
- **Solution:** 
  1. Check database: `SELECT * FROM menus WHERE is_best_seller = 1`
  2. Check API response di Network tab
  3. Clear cache

**Problem:** Migration error "column already exists"
- **Solution:** Kolom sudah ada, skip migration atau drop column dulu

---

## 🎓 TECHNICAL DETAILS

### API Request Flow

```
Admin clicks checkbox
    ↓
JavaScript onchange event
    ↓
Call apiRequest() with PATCH method
    ↓
Backend route: /api/admin/menus/:id/toggle-bestseller
    ↓
Controller: toggleBestSeller()
    ↓
Service: menuService.toggleBestSeller()
    ↓
Database: UPDATE menus SET is_best_seller = NOT is_best_seller
    ↓
Response: { success: true, message: "..." }
    ↓
Frontend: showCustomAlert() & loadMenus()
```

### Database Query Optimization

**Before:**
```sql
SELECT * FROM menus WHERE is_available = 1 
ORDER BY category, name
```

**After:**
```sql
SELECT * FROM menus WHERE is_available = 1 
ORDER BY is_best_seller DESC, is_new DESC, category, name
```

**Benefit:**
- Best seller muncul duluan
- New menu muncul setelah best seller
- Lebih menarik untuk customer

---

## 📈 FUTURE ENHANCEMENTS

### Possible Improvements

1. **Auto-expire New Badge**
   - Otomatis uncheck setelah 2 minggu
   - Cron job atau scheduled task

2. **Best Seller Analytics**
   - Hitung otomatis dari data penjualan
   - Auto-suggest menu untuk dijadikan best seller

3. **Badge Customization**
   - Admin bisa ganti warna badge
   - Admin bisa ganti text badge

4. **Multiple Badges**
   - Promo badge
   - Discount badge
   - Spicy level badge

---

## ✅ CHECKLIST IMPLEMENTASI

- [x] Database migration created
- [x] Backend service updated
- [x] Backend controller updated
- [x] Backend routes updated
- [x] Admin page UI updated
- [x] Admin page JavaScript updated
- [x] Customer menu page updated
- [x] Subcategory dropdown implemented
- [x] Documentation created
- [ ] Migration executed (user needs to run)
- [ ] Testing completed
- [ ] Deployed to production

---

**Prepared by:** Kiro AI Assistant  
**Date:** 29 Mei 2026  
**Version:** 1.0  

---

*Selamat menggunakan fitur baru! 🎉*
