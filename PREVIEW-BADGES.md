# 🎨 VISUAL PREVIEW: Best Seller & New Menu Badges

## 📱 Customer View (Menu Page)

### Menu Card dengan Best Seller Badge

```
┌─────────────────────────────────────┐
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  │      [GAMBAR MENU]          │   │  ← Image
│  │                             │   │
│  │  ┌──────────────┐           │   │
│  │  │ Rice Bowl    │  🔥 Best  │   │  ← Category + Badge
│  │  └──────────────┘  Seller   │   │
│  └─────────────────────────────┘   │
│                                     │
│  NASI GORENG SPESIAL               │  ← Nama Menu
│                                     │
│  Nasi goreng dengan telur,         │  ← Deskripsi
│  ayam, dan sayuran segar           │
│                                     │
│  ─────────────────────────────     │
│  Harga          Rp 25.000          │  ← Harga
│                                     │
│  [Tambahkan ke Keranjang]          │  ← Button
└─────────────────────────────────────┘
```

### Menu Card dengan New Badge

```
┌─────────────────────────────────────┐
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  │      [GAMBAR MENU]          │   │
│  │                             │   │
│  │  ┌──────────────┐           │   │
│  │  │ Minuman -    │  ✨ New   │   │  ← Category + Badge
│  │  │ Coffee       │           │   │
│  │  └──────────────┘           │   │
│  └─────────────────────────────┘   │
│                                     │
│  ES KOPI SUSU GULA AREN           │
│                                     │
│  Kopi robusta dengan susu          │
│  segar dan gula aren asli          │
│                                     │
│  ─────────────────────────────     │
│  Harga          Rp 18.000          │
│                                     │
│  [Tambahkan ke Keranjang]          │
└─────────────────────────────────────┘
```

### Menu Card dengan KEDUA Badge

```
┌─────────────────────────────────────┐
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  │      [GAMBAR MENU]          │   │
│  │                             │   │
│  │  ┌──────────────┐           │   │
│  │  │ Burger       │  🔥 Best  │   │  ← Best Seller
│  │  └──────────────┘  Seller   │   │
│  │                   ✨ New    │   │  ← New Menu
│  └─────────────────────────────┘   │
│                                     │
│  MIZUKA SPECIAL BURGER             │
│                                     │
│  Burger jumbo dengan daging        │
│  premium dan keju mozzarella       │
│                                     │
│  ─────────────────────────────     │
│  Harga          Rp 35.000          │
│                                     │
│  [Tambahkan ke Keranjang]          │
└─────────────────────────────────────┘
```

---

## 💻 Admin View (Kelola Menu)

### Tabel Menu dengan Checkbox

```
┌────────────────────────────────────────────────────────────────────────────────┐
│  KELOLA MENU                                                                   │
├────┬──────────────────┬──────────────┬───────────┬──────────┬──────┬──────┬───┤
│ ID │ Nama             │ Kategori     │ Harga     │ Status   │ 🔥   │ ✨   │   │
│    │                  │              │           │          │ Best │ New  │   │
├────┼──────────────────┼──────────────┼───────────┼──────────┼──────┼──────┼───┤
│ 01 │ Nasi Goreng      │ Rice Bowl    │ Rp 25.000 │ Tersedia │ [✓]  │ [ ]  │...│
│    │ Spesial          │              │           │          │      │      │   │
├────┼──────────────────┼──────────────┼───────────┼──────────┼──────┼──────┼───┤
│ 02 │ Es Kopi Susu     │ Minuman -    │ Rp 18.000 │ Tersedia │ [ ]  │ [✓]  │...│
│    │ Gula Aren        │ Coffee       │           │          │      │      │   │
├────┼──────────────────┼──────────────┼───────────┼──────────┼──────┼──────┼───┤
│ 03 │ Mizuka Special   │ Burger       │ Rp 35.000 │ Tersedia │ [✓]  │ [✓]  │...│
│    │ Burger           │              │           │          │      │      │   │
└────┴──────────────────┴──────────────┴───────────┴──────────┴──────┴──────┴───┘

Legend:
[✓] = Checked (Badge aktif)
[ ] = Unchecked (Badge tidak aktif)
... = Tombol Toggle, Edit, Hapus
```

### Form Tambah Menu - Kategori Minuman

```
┌─────────────────────────────────────────────────────────┐
│  TAMBAH MENU BARU                                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Nama Menu                                              │
│  ┌───────────────────────────────────────────────────┐ │
│  │ Es Kopi Susu Gula Aren                            │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  Deskripsi                                              │
│  ┌───────────────────────────────────────────────────┐ │
│  │ Kopi robusta dengan susu segar dan gula aren asli │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  Harga                    Kategori                      │
│  ┌──────────────────┐    ┌──────────────────────────┐  │
│  │ 18000            │    │ Minuman              [▼] │  │
│  └──────────────────┘    └──────────────────────────┘  │
│                                                         │
│  Sub-Kategori Minuman  ← MUNCUL OTOMATIS!              │
│  ┌───────────────────────────────────────────────────┐ │
│  │ Coffee                                        [▼] │ │
│  └───────────────────────────────────────────────────┘ │
│  Pilihan:                                               │
│  • Susu Murni                                           │
│  • Milk Based                                           │
│  • Coffee         ← DIPILIH                             │
│  • Tea                                                  │
│  • Yakult                                               │
│  • Boba                                                 │
│                                                         │
│  Gambar Menu                                            │
│  ┌───────────────────────────────────────────────────┐ │
│  │  📷 Pilih & Crop Gambar Menu                      │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  [ Tambah Menu ]                                        │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 Badge Design Specs

### Best Seller Badge 🔥

```css
Background: linear-gradient(to right, #f97316, #ef4444)
           (Orange 500 → Red 500)
Text: White (#ffffff)
Font: Extrabold, 9px, Uppercase
Padding: 6px 12px
Border Radius: 9999px (full rounded)
Shadow: Large
Icon: 🔥
Position: Absolute, Top-right (16px from top, 16px from right)
```

**Visual:**
```
┌──────────────────┐
│ 🔥 BEST SELLER  │  ← Gradient Orange-Red
└──────────────────┘
```

### New Menu Badge ✨

```css
Background: linear-gradient(to right, #22c55e, #10b981)
           (Green 500 → Emerald 500)
Text: White (#ffffff)
Font: Extrabold, 9px, Uppercase
Padding: 6px 12px
Border Radius: 9999px (full rounded)
Shadow: Large
Icon: ✨
Position: Absolute, Top-right
         - 16px from top (jika tidak ada best seller)
         - 56px from top (jika ada best seller di atasnya)
         - 16px from right
```

**Visual:**
```
┌──────────────┐
│ ✨ NEW      │  ← Gradient Green-Emerald
└──────────────┘
```

---

## 📊 Database Structure

### Tabel `menus` - Kolom Baru

```
┌────┬──────────┬─────────────┬────────┬──────────┬──────────────┬───────────────┬──────────────┐
│ id │ name     │ category    │ price  │ is_avail │ is_best_sell │ is_new        │ subcategory  │
├────┼──────────┼─────────────┼────────┼──────────┼──────────────┼───────────────┼──────────────┤
│ 1  │ Nasi     │ Rice Bowl   │ 25000  │ 1        │ 1            │ 0             │ NULL         │
│    │ Goreng   │             │        │          │ ✓ Best       │               │              │
├────┼──────────┼─────────────┼────────┼──────────┼──────────────┼───────────────┼──────────────┤
│ 2  │ Es Kopi  │ Minuman     │ 18000  │ 1        │ 0            │ 1             │ Coffee       │
│    │ Susu     │             │        │          │              │ ✓ New         │              │
├────┼──────────┼─────────────┼────────┼──────────┼──────────────┼───────────────┼──────────────┤
│ 3  │ Mizuka   │ Burger      │ 35000  │ 1        │ 1            │ 1             │ NULL         │
│    │ Burger   │             │        │          │ ✓ Best       │ ✓ New         │              │
└────┴──────────┴─────────────┴────────┴──────────┴──────────────┴───────────────┴──────────────┘

Legend:
1 = True/Active
0 = False/Inactive
```

---

## 🔄 User Flow

### Admin Flow: Menandai Best Seller

```
┌─────────────┐
│ Admin Login │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│ Buka Tab Menu   │
└──────┬──────────┘
       │
       ▼
┌──────────────────────────┐
│ Lihat Tabel Menu         │
│ Kolom: 🔥 Best           │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Centang Checkbox         │ ← Click!
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ API Call:                │
│ PATCH /menus/:id/        │
│ toggle-bestseller        │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Database Update:         │
│ is_best_seller = 1       │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Alert: "Status best      │
│ seller berhasil diubah"  │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Reload Tabel Menu        │
│ Checkbox tetap checked   │
└──────────────────────────┘
```

### Customer Flow: Melihat Badge

```
┌─────────────────┐
│ Buka Menu Page  │
└──────┬──────────┘
       │
       ▼
┌──────────────────────────┐
│ API Call:                │
│ GET /public/menus        │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Response includes:       │
│ - is_best_seller: 1      │
│ - is_new: 0              │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ JavaScript checks:       │
│ if (menu.is_best_seller) │
│   show badge 🔥          │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Badge muncul di card     │
│ Posisi: top-right        │
└──────────────────────────┘
```

---

## 💡 Use Cases

### Use Case 1: Menu Baru Launching

**Scenario:** Restaurant menambah menu baru "Ramen Spicy"

**Steps:**
1. Admin login
2. Tambah menu baru:
   - Nama: Ramen Spicy
   - Kategori: Ramen
   - Harga: 28000
   - Upload gambar
3. Setelah menu ditambahkan, centang checkbox "✨ New"
4. Customer buka menu page
5. Badge "✨ New" muncul di card Ramen Spicy
6. Customer tertarik mencoba menu baru!

**Result:** Meningkatkan awareness menu baru

---

### Use Case 2: Promosi Best Seller

**Scenario:** Nasi Goreng Spesial adalah menu terlaris

**Steps:**
1. Admin analisis data penjualan
2. Nasi Goreng Spesial paling laris
3. Admin centang checkbox "🔥 Best"
4. Customer buka menu page
5. Badge "🔥 Best Seller" muncul
6. Customer lebih yakin untuk pesan

**Result:** Social proof, meningkatkan penjualan

---

### Use Case 3: Menu Minuman dengan Subcategory

**Scenario:** Menambah berbagai jenis minuman

**Steps:**
1. Admin tambah menu "Es Teh Manis"
   - Kategori: Minuman
   - Subcategory: Tea ← Dropdown muncul otomatis
2. Admin tambah menu "Cappuccino"
   - Kategori: Minuman
   - Subcategory: Coffee
3. Customer lihat menu
   - "Minuman - Tea" untuk Es Teh
   - "Minuman - Coffee" untuk Cappuccino

**Result:** Lebih mudah browse minuman by type

---

## 🎯 Marketing Impact

### Before (Tanpa Badge)

```
Menu List:
• Nasi Goreng Spesial - Rp 25.000
• Mie Goreng - Rp 22.000
• Es Kopi Susu - Rp 18.000
• Burger Cheese - Rp 30.000

Customer: "Hmm, pilih yang mana ya?"
```

### After (Dengan Badge)

```
Menu List:
• Nasi Goreng Spesial 🔥 - Rp 25.000  ← "Wah best seller!"
• Mie Goreng - Rp 22.000
• Es Kopi Susu ✨ - Rp 18.000          ← "Menu baru, coba ah!"
• Burger Cheese - Rp 30.000

Customer: "Oke, pesan yang best seller sama yang baru!"
```

**Impact:**
- ✅ Meningkatkan conversion rate
- ✅ Membantu customer decision making
- ✅ Promosi menu baru lebih efektif
- ✅ Social proof untuk menu populer

---

## 📈 Expected Results

### Metrics to Track

1. **Click Rate**
   - Menu dengan badge vs tanpa badge
   - Expected: +30-50% click rate

2. **Order Rate**
   - Best seller menu order increase
   - New menu trial rate
   - Expected: +20-40% order rate

3. **Customer Satisfaction**
   - Easier menu selection
   - Less decision time
   - Expected: Better UX score

---

**Prepared by:** Kiro AI Assistant  
**Date:** 29 Mei 2026  

---

*Visual preview untuk membantu memahami fitur baru! 🎨*
