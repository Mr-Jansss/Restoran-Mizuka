# 🚀 QUICK START: Best Seller & New Menu Badges

## ⚡ Instalasi Cepat

### 1. Jalankan Migration (WAJIB!)

```bash
# Buka MySQL
mysql -u root -p

# Jalankan migration
USE restoran_mizuka;
source server/migration-add-badges.sql;

# Atau copy-paste isi file migration-add-badges.sql ke MySQL Workbench
```

### 2. Restart Server

```bash
cd server
npm start
```

### 3. Test Fitur

1. Login sebagai admin: `admin@mizuka.com` / `admin123`
2. Buka tab "Kelola Menu"
3. Lihat kolom baru: **🔥 Best** dan **✨ New**
4. Centang checkbox untuk menandai menu
5. Buka halaman menu sebagai customer
6. Badge akan muncul di menu yang ditandai!

---

## 📋 Fitur Baru

### 1. Best Seller Badge 🔥
- Admin centang checkbox di kolom "🔥 Best"
- Badge oranye-merah muncul di menu customer
- Untuk menu yang paling laris

### 2. New Menu Badge ✨
- Admin centang checkbox di kolom "✨ New"
- Badge hijau muncul di menu customer
- Untuk menu yang baru ditambahkan

### 3. Subcategory Minuman
- Saat tambah menu kategori "Minuman"
- Dropdown subcategory muncul otomatis
- 6 pilihan: Susu Murni, Milk Based, Coffee, Tea, Yakult, Boba

---

## 🎯 Cara Pakai

### Admin:
1. Login → Tab "Kelola Menu"
2. **Centang** checkbox untuk aktifkan badge
3. **Uncheck** untuk nonaktifkan badge
4. Otomatis tersimpan!

### Customer:
- Badge muncul otomatis di halaman menu
- Tidak perlu setting apapun

---

## ⚠️ Troubleshooting

**Checkbox tidak muncul?**
→ Jalankan migration SQL dulu!

**Badge tidak muncul di customer?**
→ Clear browser cache (Ctrl + Shift + Delete)

**Error saat migration?**
→ Pastikan database `restoran_mizuka` sudah ada

---

## 📚 Dokumentasi Lengkap

Lihat file: `FITUR-BARU-BADGES.md`

---

**Happy Coding! 🎉**
