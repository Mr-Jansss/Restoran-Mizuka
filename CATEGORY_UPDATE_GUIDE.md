# Panduan Update Kategori Menu

## Perubahan yang Dilakukan

Sistem kategori menu telah diperbarui dengan struktur yang lebih detail:

### Kategori Baru:
1. **Rice Bowl** - Menu nasi dalam mangkuk
2. **Burger** - Menu burger
3. **Ramen** - Menu ramen
4. **Yamie** - Menu yamie/mie
5. **Dimsum** - Menu dimsum
6. **Snack** - Makanan ringan
7. **Toast** - Menu roti panggang
8. **Minuman** - Minuman dengan sub-kategori:
   - Susu Murni
   - Milk Based
   - Coffee
   - Tea
   - Yakult
   - Boba
   - Squash

## Cara Migrasi Database

### Untuk Database Baru:
Jalankan file `server/database.sql` yang sudah diperbarui.

### Untuk Database yang Sudah Ada:
1. Backup database Anda terlebih dahulu
2. Jalankan file migrasi:
   ```bash
   mysql -u root -p restoran_mizuka < server/migration-add-subcategory.sql
   ```

3. Update kategori menu yang sudah ada secara manual melalui admin panel atau langsung di database:
   ```sql
   -- Contoh update untuk minuman
   UPDATE menus SET category = 'Minuman', subcategory = 'Coffee' 
   WHERE name LIKE '%kopi%' OR name LIKE '%coffee%';
   
   UPDATE menus SET category = 'Minuman', subcategory = 'Tea' 
   WHERE name LIKE '%teh%' OR name LIKE '%tea%';
   
   UPDATE menus SET category = 'Minuman', subcategory = 'Milk Based' 
   WHERE name LIKE '%milk%' OR name LIKE '%susu%';
   ```

## Perubahan File

### Backend:
- ✅ `server/database.sql` - Tambah kolom `subcategory`
- ✅ `server/migration-add-subcategory.sql` - Script migrasi untuk database existing
- ✅ `server/src/services/menu.service.js` - Update query untuk include subcategory
- ✅ `server/src/controllers/menu.controller.js` - Update controller untuk handle subcategory

### Frontend:
- ✅ `client/pages/admin.html` - Update form tambah menu dengan dropdown kategori baru dan subcategory
- ✅ `client/pages/menu.html` - Update filter kategori dan tampilan card menu

## Cara Menggunakan

### Menambah Menu Baru (Admin):
1. Login sebagai admin
2. Pilih kategori dari dropdown (Rice Bowl, Burger, Ramen, dll)
3. Jika memilih "Minuman", akan muncul dropdown sub-kategori
4. Pilih sub-kategori minuman (Coffee, Tea, Milk Based, dll)
5. Isi data lainnya dan submit

### Filter Menu (Customer):
1. Buka halaman menu
2. Klik tombol kategori yang diinginkan
3. Menu akan difilter berdasarkan kategori
4. Untuk minuman, badge akan menampilkan "Minuman - [Sub-kategori]"

## Catatan Penting

- Sub-kategori hanya tersedia untuk kategori "Minuman"
- Sub-kategori bersifat opsional untuk kategori lain (akan NULL di database)
- Tampilan di frontend akan otomatis menampilkan "Kategori - Sub-kategori" jika ada sub-kategori
- Filter di halaman menu customer berdasarkan kategori utama, bukan sub-kategori

## Testing

Setelah migrasi, pastikan untuk test:
1. ✅ Tambah menu baru dengan kategori baru
2. ✅ Tambah menu minuman dengan sub-kategori
3. ✅ Filter menu di halaman customer
4. ✅ Tampilan kategori di card menu
5. ✅ Tampilan kategori di tabel admin

## Rollback (Jika Diperlukan)

Jika ingin kembali ke struktur lama:
```sql
-- Backup data subcategory jika diperlukan
CREATE TABLE menus_backup AS SELECT * FROM menus;

-- Hapus kolom subcategory
ALTER TABLE menus DROP COLUMN subcategory;

-- Kembalikan kategori lama
UPDATE menus SET category = 'Makanan Utama' WHERE category IN ('Rice Bowl', 'Burger', 'Ramen', 'Yamie', 'Dimsum');
UPDATE menus SET category = 'Makanan Ringan' WHERE category = 'Snack';
UPDATE menus SET category = 'Dessert' WHERE category = 'Toast';
```
