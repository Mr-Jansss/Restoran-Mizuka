const express = require('express');
const cors = require('cors');
const path = require('path');

const publicRoutes = require('./routes/public.routes');
const authRoutes = require('./routes/auth.routes');
const waiterRoutes = require('./routes/waiter.routes');
const chefRoutes = require('./routes/chef.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();

// CORS Configuration - Allow all origins untuk development
const corsOptions = {
  origin: '*', // Allow semua origin
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200
};

// Middleware
app.use(cors(corsOptions));

// Logging middleware untuk debug
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files untuk gambar upload
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
  maxAge: '1d', // Cache 1 hari
  etag: true
}));

// Serve static files dari folder client dengan cache control
app.use(express.static(path.join(__dirname, '../../client'), {
  maxAge: '1h', // Cache 1 jam untuk development
  etag: true,
  setHeaders: (res, filePath) => {
    // CSS dan JS files - cache tapi bisa revalidate
    if (filePath.endsWith('.css') || filePath.endsWith('.js')) {
      res.setHeader('Cache-Control', 'public, max-age=3600, must-revalidate');
    }
    // Images - cache lebih lama
    if (filePath.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) {
      res.setHeader('Cache-Control', 'public, max-age=86400');
    }
  }
}));

// API Routes
app.use('/api/public', publicRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/waiter', waiterRoutes);
app.use('/api/chef', chefRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Restoran Mizuka API is running' });
});

// Root redirect ke home
app.get('/', (req, res) => {
  res.redirect('/pages/home.html');
});

// 404 handler untuk API
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan'
  });
});

// 404 handler untuk halaman
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../../client/pages/home.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan server',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

module.exports = app;
