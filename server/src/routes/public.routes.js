const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menu.controller');
const orderController = require('../controllers/order.controller');
const settingsController = require('../controllers/settings.controller');
const { uploadPaymentProof } = require('../config/multer-qris');

// Menu publik (untuk pelanggan)
router.get('/menus', menuController.getAvailableMenus);

// Order publik (untuk pelanggan)
router.post('/orders', orderController.createOrder);
router.get('/orders/:token', orderController.getOrderByToken);
router.get('/orders/track/:token', orderController.getOrderByToken); // Alias untuk tracking

// Payment proof upload (untuk pelanggan)
router.post('/orders/:token/payment-proof', uploadPaymentProof.single('payment_proof'), orderController.uploadPaymentProof);

// QRIS image (untuk pelanggan lihat QR code)
router.get('/qris', settingsController.getQrisImage);

module.exports = router;
