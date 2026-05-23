Sistem Informasi Pemesanan Makanan - Restoran Mizuka

Aplikasi web-based untuk manajemen pemesanan makanan di restoran dengan sistem multi-role yang terdiri dari Admin, Pramusaji, dan Koki. Sistem ini dirancang untuk mempermudah proses pemesanan pelanggan tanpa memerlukan registrasi akun, menggunakan mekanisme order token untuk tracking pesanan secara real-time.

FITUR UTAMA

Pelanggan (Tanpa Login)

Sistem pelanggan dirancang untuk kemudahan akses tanpa perlu registrasi atau login. Pelanggan dapat langsung mengakses menu yang tersedia, menambahkan item ke keranjang belanja, dan melakukan checkout dengan hanya memasukkan nomor meja. Setelah checkout, sistem akan menghasilkan token pesanan unik berupa 6 digit angka yang dapat digunakan untuk melacak status pesanan secara real-time. Pelanggan juga dapat melihat progress pesanan mulai dari konfirmasi pramusaji, proses memasak di dapur, hingga pesanan siap disajikan.

Fitur pembayaran mendukung dua metode: Cash (bayar di kasir) dan QRIS (scan QR code dan upload bukti pembayaran). Untuk pembayaran QRIS, pelanggan akan melihat QR code yang telah diupload oleh admin, melakukan pembayaran melalui e-wallet, kemudian mengupload screenshot bukti pembayaran yang akan diverifikasi oleh pramusaji sebelum pesanan diproses.

Pramusaji (Login Required)

Dashboard pramusaji menampilkan statistik real-time meliputi jumlah pesanan baru, pesanan yang sedang diproses, pesanan yang sedang dimasak, dan pesanan yang siap disajikan. Pramusaji memiliki akses untuk melihat semua pesanan baru yang masuk, melakukan konfirmasi pesanan untuk diteruskan ke dapur, atau membatalkan pesanan jika diperlukan. Setiap pesanan menampilkan detail lengkap termasuk nomor meja, item yang dipesan, total harga, metode pembayaran, dan catatan khusus dari pelanggan.

Untuk pesanan dengan metode pembayaran QRIS, pramusaji dapat melihat bukti pembayaran yang diupload pelanggan dan melakukan verifikasi. Jika bukti pembayaran valid, pramusaji dapat mengkonfirmasi pesanan untuk diproses. Jika tidak valid, pesanan dapat dibatalkan dengan memberikan alasan pembatalan.

Koki (Login Required)

Dashboard koki menampilkan dua statistik utama: jumlah pesanan yang menunggu untuk dimasak dan jumlah pesanan yang sedang dalam proses memasak. Koki hanya melihat pesanan yang sudah dikonfirmasi oleh pramusaji, sehingga dapat fokus pada proses memasak tanpa terganggu oleh pesanan yang belum valid.

Setiap card pesanan menampilkan informasi detail menu yang harus dimasak, jumlah porsi, nomor meja, dan catatan khusus dari pelanggan (misalnya tingkat kepedasan, alergi, atau preferensi lainnya). Koki dapat mengubah status pesanan dari "dikonfirmasi" menjadi "dimasak" ketika mulai memasak, dan mengubah menjadi "siap" ketika pesanan sudah selesai dan siap disajikan.

Admin (Login Required)

Dashboard admin menyediakan overview lengkap sistem dengan statistik meliputi total pesanan hari ini, total pendapatan, jumlah menu yang tersedia, dan total pengguna terdaftar. Admin memiliki akses penuh untuk manajemen menu dengan fitur CRUD (Create, Read, Update, Delete) lengkap termasuk upload gambar menu. Setiap menu dapat di-toggle ketersediaannya tanpa perlu menghapus dari database.

Fitur manajemen pengguna memungkinkan admin untuk menambah, melihat, dan menghapus akun pramusaji dan koki. Admin juga dapat mengupload atau mengubah QR code QRIS untuk pembayaran digital. Sistem pelaporan menyediakan visualisasi data dalam bentuk grafik real-time yang mencakup line chart untuk penjualan per jam, bar chart untuk menu terlaris, dan pie chart untuk distribusi kategori menu dengan filter periode (7 hari, 30 hari, atau 365 hari). Semua laporan dapat diekspor ke format PDF dengan formatting profesional.

TEKNOLOGI YANG DIGUNAKAN

TEKNOLOGI YANG DIGUNAKAN

Backend

Server-side aplikasi dibangun menggunakan Node.js dengan framework Express.js untuk handling HTTP requests dan routing. Database menggunakan MySQL dengan native query tanpa ORM untuk performa optimal dan kontrol penuh terhadap query. Autentikasi menggunakan JSON Web Token (JWT) dengan masa berlaku 24 jam untuk keamanan session management.

Password pengguna di-hash menggunakan bcrypt dengan salt rounds 10 untuk keamanan maksimal. Upload file gambar menu menggunakan Multer middleware dengan validasi tipe file (hanya gambar) dan ukuran maksimal 5MB. Struktur kode mengikuti pattern MVC (Model-View-Controller) dengan pemisahan layer: routes untuk endpoint definition, controllers untuk request handling, dan services untuk business logic.

Frontend

User interface dibangun menggunakan HTML5 semantic markup untuk struktur yang jelas dan SEO-friendly. Styling menggunakan CSS3 custom dengan CSS Variables untuk theming yang konsisten, Flexbox dan Grid untuk layout responsif, dan animasi smooth untuk user experience yang lebih baik. JavaScript menggunakan vanilla ES6+ tanpa framework untuk performa optimal, dengan Fetch API untuk komunikasi dengan backend REST API.

Komponen UI dibuat modular dan reusable seperti navbar, footer, dan modal untuk maintainability yang lebih baik. Sistem menggunakan localStorage untuk menyimpan cart items dan JWT token. Real-time updates menggunakan polling mechanism dengan interval 10-30 detik untuk tracking pesanan dan refresh dashboard statistics.

STRUKTUR FOLDER

Proyek ini menggunakan struktur monorepo dengan pemisahan jelas antara backend (server) dan frontend (client).

Server Directory:
- src/config: Berisi konfigurasi database connection, multer setup untuk upload, dan environment variables
- src/controllers: Layer untuk handling HTTP requests dan responses
- src/services: Business logic layer yang berisi core functionality aplikasi
- src/routes: Definisi API endpoints dengan middleware authentication dan authorization
- src/middlewares: Custom middleware untuk auth verification, role checking, dan file upload validation
- src/utils: Helper functions seperti UUID generator dan formatter
- src/uploads/menus: Folder penyimpanan gambar menu yang diupload
- app.js: Express application setup dengan middleware configuration
- server.js: Entry point untuk menjalankan server

Client Directory:
- pages: Semua HTML pages (home, menu, cart, track-order, login, admin, waiter, chef)
- assets/css: Stylesheet files dengan custom CSS variables dan responsive design
- assets/js: JavaScript utilities (config, cart management, formatters)
- assets/img: Static images dan logo
- components: Reusable JavaScript components (navbar, footer, modal)
- public: Static files yang di-serve langsung (favicon, index.html)

INSTALASI DAN SETUP

Persyaratan Sistem:
- Node.js versi 14 atau lebih tinggi
- MySQL versi 5.7 atau lebih tinggi
- NPM atau Yarn package manager
- Browser modern (Chrome, Firefox, Edge, Safari)

Langkah 1: Clone Repository

Clone repository ini ke local machine Anda menggunakan Git. Jika tidak menggunakan Git, download ZIP file dan extract ke folder yang diinginkan.

Langkah 2: Setup Database

Buka MySQL client atau phpMyAdmin, kemudian buat database baru dengan nama "restoran_mizuka". Jalankan file database.sql yang ada di folder server untuk membuat semua tabel yang diperlukan. File ini akan membuat tabel users, menus, orders, order_items, dan settings beserta relasi antar tabel.

Struktur database dirancang dengan normalisasi yang baik untuk menghindari redundansi data. Tabel orders menyimpan informasi pesanan utama, sedangkan order_items menyimpan detail item yang dipesan dengan foreign key ke tabel orders dan menus. Tabel settings digunakan untuk menyimpan konfigurasi aplikasi seperti QR code QRIS.

Langkah 3: Setup Backend

Masuk ke folder server dan jalankan "npm install" untuk menginstall semua dependencies yang diperlukan. Buat file .env di folder server dengan konfigurasi berikut:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=restoran_mizuka
DB_PORT=3306
JWT_SECRET=your_secret_key_here
PORT=3000

Ganti your_mysql_password dengan password MySQL Anda dan your_secret_key_here dengan string random untuk JWT secret. JWT secret sebaiknya menggunakan string yang panjang dan random untuk keamanan maksimal.

Langkah 4: Membuat User Admin

Untuk membuat user admin pertama kali, jalankan script Node.js berikut untuk generate password hash:

node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('admin123', 10).then(hash => console.log(hash));"

Copy hash yang dihasilkan, kemudian jalankan query SQL berikut di MySQL:

USE restoran_mizuka;
INSERT INTO users (email, password, name, role) VALUES ('admin@mizuka.com', 'PASTE_HASH_HERE', 'Admin Mizuka', 'admin');

Ganti PASTE_HASH_HERE dengan hash yang sudah di-copy. Setelah ini, Anda dapat login sebagai admin dan membuat user pramusaji dan koki melalui dashboard admin.

Langkah 5: Menjalankan Server

Dari folder server, jalankan "npm start" untuk production mode atau "npm run dev" untuk development mode dengan auto-reload menggunakan nodemon. Server akan berjalan di http://localhost:3000 secara default. Pastikan tidak ada aplikasi lain yang menggunakan port 3000.

Langkah 6: Mengakses Aplikasi

Buka browser dan akses file HTML di folder client/pages. Untuk pelanggan, buka home.html atau menu.html. Untuk staff (admin, pramusaji, koki), buka login.html terlebih dahulu. Jika menggunakan VS Code, Anda dapat menggunakan Live Server extension atau Dev Tunnels untuk akses dari device lain.

AKUN LOGIN DEFAULT

AKUN LOGIN DEFAULT

Setelah membuat user admin menggunakan langkah di atas, Anda dapat login dengan kredensial berikut:

Email: admin@mizuka.com
Password: admin123

Setelah login sebagai admin, Anda dapat membuat akun untuk pramusaji dan koki melalui menu Manajemen Pengguna di dashboard admin. Pastikan untuk menggunakan email yang valid dan password yang kuat untuk setiap user.

API ENDPOINTS

Dokumentasi lengkap API endpoints yang tersedia dalam aplikasi ini. Semua endpoint menggunakan format JSON untuk request dan response body.

Public Endpoints (Tanpa Autentikasi)

GET /api/public/menus
Mengambil daftar semua menu yang tersedia (is_available = true). Response berisi array menu dengan informasi id, name, description, price, category, image_url, dan is_available.

POST /api/public/orders
Membuat pesanan baru. Request body harus berisi table_number (integer), payment_method (cash/qris), dan items (array of objects dengan menu_id, quantity, notes). Response berisi order_id, order_token (6 digit), table_number, total_price, dan status.

GET /api/public/orders/track/:token
Melacak status pesanan menggunakan order token. Response berisi informasi lengkap pesanan termasuk items, status, created_at, dan updated_at.

POST /api/public/orders/:token/payment-proof
Upload bukti pembayaran untuk pesanan QRIS. Request menggunakan multipart/form-data dengan field payment_proof (file gambar). Response berisi konfirmasi upload berhasil.

GET /api/public/qris
Mengambil QR code QRIS yang diupload oleh admin. Response berisi URL gambar QR code.

Authentication Endpoints

POST /api/auth/login
Login untuk staff (admin, pramusaji, koki). Request body berisi email dan password. Response berisi token JWT, user info (id, email, name, role), dan expires_in (24 jam).

Pramusaji Endpoints (Memerlukan JWT Token dengan Role Pramusaji)

GET /api/waiter/orders/status/baru
Mengambil semua pesanan dengan status "baru" yang belum dikonfirmasi. Response berisi array pesanan dengan detail lengkap.

GET /api/waiter/orders/status/dikonfirmasi
Mengambil pesanan yang sudah dikonfirmasi dan sedang diproses di dapur.

GET /api/waiter/orders/status/dimasak
Mengambil pesanan yang sedang dalam proses memasak.

GET /api/waiter/orders/status/siap
Mengambil pesanan yang sudah siap disajikan.

GET /api/waiter/orders/:id
Mengambil detail pesanan spesifik berdasarkan order ID.

PATCH /api/waiter/orders/:id/confirm
Mengkonfirmasi pesanan untuk diteruskan ke dapur. Status berubah dari "baru" menjadi "dikonfirmasi".

PATCH /api/waiter/orders/:id/cancel
Membatalkan pesanan. Status berubah menjadi "dibatalkan". Request body dapat berisi cancel_reason.

GET /api/waiter/stats
Mengambil statistik untuk dashboard pramusaji: jumlah pesanan baru, diproses, sedang dimasak, dan siap.

Koki Endpoints (Memerlukan JWT Token dengan Role Koki)

GET /api/chef/orders/status/dikonfirmasi
Mengambil pesanan yang sudah dikonfirmasi dan menunggu untuk dimasak.

GET /api/chef/orders/status/dimasak
Mengambil pesanan yang sedang dalam proses memasak.

GET /api/chef/orders/:id
Mengambil detail pesanan spesifik.

PATCH /api/chef/orders/:id/cooking
Mengubah status pesanan menjadi "dimasak" ketika koki mulai memasak.

PATCH /api/chef/orders/:id/ready
Mengubah status pesanan menjadi "siap" ketika pesanan sudah selesai dimasak.

GET /api/chef/stats
Mengambil statistik untuk dashboard koki: jumlah pesanan menunggu dimasak dan sedang dimasak.

Admin Endpoints (Memerlukan JWT Token dengan Role Admin)

Menu Management:
GET /api/admin/menus - Mengambil semua menu termasuk yang tidak tersedia
POST /api/admin/menus - Menambah menu baru (multipart/form-data: name, description, price, category, image)
PUT /api/admin/menus/:id - Update menu (multipart/form-data)
DELETE /api/admin/menus/:id - Hapus menu dari database
PATCH /api/admin/menus/:id/toggle - Toggle ketersediaan menu tanpa menghapus

User Management:
GET /api/admin/users - Mengambil semua user kecuali admin
POST /api/admin/users - Menambah user baru (pramusaji/koki)
DELETE /api/admin/users/:id - Hapus user

Settings Management:
GET /api/admin/settings/qris - Mengambil QR code QRIS
POST /api/admin/settings/qris - Upload/update QR code QRIS (multipart/form-data)

Reports:
GET /api/admin/reports/daily - Laporan harian dengan total pesanan dan pendapatan
GET /api/admin/reports/hourly - Data penjualan per jam untuk line chart
GET /api/admin/reports/top-menus - Menu terlaris untuk bar chart
GET /api/admin/reports/period?days=7 - Distribusi kategori untuk pie chart (7/30/365 hari)

GET /api/admin/stats - Statistik dashboard: total pesanan, pendapatan, menu tersedia, total user

DESAIN DAN STYLING

Aplikasi menggunakan skema warna yang konsisten dan modern dengan pendekatan Material Design. Warna utama adalah hijau (#2d6a4f) yang memberikan kesan natural dan fresh, cocok untuk aplikasi restoran. Warna sekunder oranye (#ff6b35) digunakan untuk call-to-action dan highlight. Warna merah (#d62828) digunakan untuk indikasi danger atau alert seperti tombol cancel dan delete.

Typography menggunakan system font stack untuk performa optimal: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, sans-serif. Font size menggunakan rem unit untuk accessibility yang lebih baik. Spacing menggunakan 8px grid system untuk konsistensi layout.

Layout responsif menggunakan kombinasi Flexbox dan CSS Grid. Breakpoint utama di 768px untuk tablet dan 1024px untuk desktop. Mobile-first approach dengan progressive enhancement untuk layar yang lebih besar. Card-based design untuk menampilkan informasi dengan hierarchy yang jelas.

Animasi dan transisi menggunakan CSS transitions dengan duration 0.2-0.3 detik untuk smooth user experience tanpa mengganggu. Hover effects pada button dan link untuk feedback visual. Loading states dan skeleton screens untuk better perceived performance.

KEAMANAN

Aplikasi ini menerapkan beberapa layer keamanan untuk melindungi data dan mencegah serangan umum:

Password Security: Semua password di-hash menggunakan bcrypt dengan salt rounds 10 sebelum disimpan ke database. Password tidak pernah disimpan dalam bentuk plain text. Saat login, password yang diinput di-compare dengan hash menggunakan bcrypt.compare().

Authentication: Menggunakan JSON Web Token (JWT) untuk stateless authentication. Token di-generate saat login dengan payload berisi user_id, email, dan role. Token memiliki expiry 24 jam dan harus di-refresh setelah expired. Token disimpan di localStorage di client-side dan dikirim via Authorization header dengan format "Bearer TOKEN".

Authorization: Role-based access control (RBAC) menggunakan middleware yang memeriksa role user dari JWT payload. Setiap endpoint protected memiliki middleware auth untuk verify token dan middleware role untuk check authorization. User hanya dapat mengakses endpoint sesuai role mereka.

SQL Injection Prevention: Semua query menggunakan parameterized queries dengan placeholder (?) untuk mencegah SQL injection. User input tidak pernah di-concatenate langsung ke query string. MySQL connection pool digunakan untuk performa dan keamanan yang lebih baik.

File Upload Security: Multer middleware memvalidasi tipe file yang diupload (hanya gambar: jpg, jpeg, png, gif). Ukuran file dibatasi maksimal 5MB untuk mencegah DoS attack. Filename di-sanitize dan di-rename menggunakan timestamp untuk menghindari collision dan path traversal attack.

CORS: Cross-Origin Resource Sharing dikonfigurasi untuk membatasi akses API hanya dari origin yang diizinkan. Dalam development, CORS diset permissive untuk testing, namun dalam production harus dibatasi ke domain spesifik.

ALUR SISTEM

Alur lengkap dari customer order hingga pesanan siap disajikan:

Step 1 - Customer Browsing:
Pelanggan mengakses aplikasi melalui QR code yang ada di meja atau URL langsung. Halaman home menampilkan featured menus dan hero section. Pelanggan dapat browse semua menu di halaman menu dengan fitur search dan filter berdasarkan kategori (Makanan Utama, Minuman, Makanan Ringan).

Step 2 - Add to Cart:
Pelanggan memilih menu yang diinginkan dan klik tombol "Tambah ke Keranjang". Item ditambahkan ke cart yang disimpan di localStorage. Badge counter di navbar menampilkan jumlah item di cart. Pelanggan dapat mengubah quantity atau menghapus item dari cart.

Step 3 - Checkout:
Di halaman cart, pelanggan memasukkan nomor meja dan memilih metode pembayaran (Cash atau QRIS). Untuk Cash, pelanggan akan bayar di kasir setelah makan. Untuk QRIS, pelanggan akan scan QR code yang ditampilkan, melakukan pembayaran via e-wallet, kemudian upload screenshot bukti pembayaran.

Step 4 - Order Created:
Sistem generate order token unik 6 digit (100000-999999) dan menyimpan pesanan ke database dengan status "baru". Pelanggan mendapat konfirmasi dengan order token yang dapat digunakan untuk tracking. Order token ditampilkan dalam modal dan dapat di-copy atau di-screenshot.

Step 5 - Waiter Confirmation:
Pramusaji login dan melihat pesanan baru di dashboard. Untuk pesanan QRIS, pramusaji memeriksa bukti pembayaran yang diupload. Jika valid, pramusaji klik tombol "Konfirmasi" untuk meneruskan pesanan ke dapur. Jika tidak valid atau ada masalah, pramusaji dapat membatalkan pesanan. Status berubah dari "baru" menjadi "dikonfirmasi".

Step 6 - Chef Cooking:
Koki login dan melihat pesanan yang sudah dikonfirmasi di dashboard. Koki membaca detail menu dan catatan khusus dari pelanggan. Ketika mulai memasak, koki klik tombol "Mulai Memasak" dan status berubah menjadi "dimasak". Setelah selesai memasak, koki klik tombol "Siap" dan status berubah menjadi "siap".

Step 7 - Order Ready:
Pramusaji melihat pesanan yang sudah siap dan mengantarkan ke meja pelanggan. Pelanggan yang melakukan tracking akan melihat notifikasi bahwa pesanan sudah siap. Untuk pembayaran Cash, pelanggan membayar di kasir setelah selesai makan.

Step 8 - Admin Reporting:
Admin dapat melihat semua pesanan yang sudah selesai (status "siap") di laporan. Dashboard menampilkan grafik penjualan real-time, menu terlaris, dan distribusi kategori. Laporan dapat diekspor ke PDF untuk dokumentasi atau analisis lebih lanjut.

TROUBLESHOOTING

Database Connection Error:
Pastikan MySQL service sedang berjalan. Di Windows, cek via Services atau Task Manager. Di Linux/Mac, gunakan command "systemctl status mysql" atau "brew services list". Periksa kredensial di file .env apakah sudah sesuai dengan konfigurasi MySQL Anda. Pastikan database "restoran_mizuka" sudah dibuat dan tabel sudah di-import dari file database.sql.

Upload Gambar Gagal:
Periksa apakah folder server/src/uploads/menus/ ada dan memiliki write permission. Di Linux/Mac, gunakan "chmod 755" untuk memberikan permission. Pastikan ukuran file tidak melebihi 5MB. Hanya format gambar (jpg, jpeg, png, gif) yang diperbolehkan. Cek console browser untuk error message spesifik.

Token Expired atau Invalid:
JWT token berlaku selama 24 jam sejak login. Jika token expired, user harus login ulang. Pastikan JWT_SECRET di file .env sama dengan yang digunakan saat generate token. Jika mengubah JWT_SECRET, semua user harus login ulang karena token lama menjadi invalid.

CORS Error:
Jika mengakses API dari domain berbeda dan mendapat CORS error, pastikan CORS middleware di server sudah dikonfigurasi dengan benar. Dalam development, gunakan cors() tanpa options untuk allow all origins. Dalam production, specify allowed origins secara eksplisit.

Menu Tidak Muncul:
Pastikan server backend sedang berjalan di port 3000. Buka browser console (F12) dan cek tab Network untuk melihat apakah request ke API berhasil. Periksa apakah ada menu dengan is_available = true di database. Cek file config.js apakah API_BASE_URL sudah sesuai dengan environment Anda.

Pesanan Tidak Masuk:
Periksa apakah ada error di console browser saat submit order. Pastikan semua field required sudah diisi (table_number, payment_method, items). Cek database apakah order masuk tapi tidak tampil karena masalah query atau filter. Verify bahwa cart tidak kosong sebelum checkout.

LISENSI DAN PENGGUNAAN

Aplikasi ini dibuat untuk tujuan edukasi dan pembelajaran. Anda bebas menggunakan, memodifikasi, dan mendistribusikan kode ini untuk keperluan pribadi atau komersial. Tidak ada garansi atau warranty yang diberikan. Penggunaan aplikasi ini sepenuhnya menjadi tanggung jawab pengguna.

Untuk pertanyaan, bug report, atau feature request, silakan buat issue di repository ini atau hubungi developer melalui email yang tercantum di profil GitHub.

Restoran Mizuka - Sistem Pemesanan Makanan Modern dan Efisien
