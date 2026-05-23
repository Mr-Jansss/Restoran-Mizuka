const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const checkRole = require('../middlewares/role.middleware');
const orderController = require('../controllers/order.controller');

// Semua route pramusaji memerlukan autentikasi dan role pramusaji
router.use(authenticate);
router.use(checkRole('pramusaji'));

// Melihat pesanan baru
router.get('/orders/status/:status', orderController.getOrdersByStatus);

// Melihat detail pesanan
router.get('/orders/:id', orderController.getOrderDetails);

// Konfirmasi pesanan
router.patch('/orders/:id/confirm', (req, res) => {
  req.body.status = 'dikonfirmasi';
  orderController.updateOrderStatus(req, res);
});

// Batalkan pesanan
router.patch('/orders/:id/cancel', (req, res) => {
  req.body.status = 'dibatalkan';
  orderController.updateOrderStatus(req, res);
});

// Payment verification (pramusaji verifies QRIS payment)
router.get('/payments/pending', orderController.getPendingPayments);
router.patch('/payments/:id/verify', orderController.verifyPayment);

module.exports = router;
