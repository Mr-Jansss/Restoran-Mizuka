const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const checkRole = require('../middlewares/role.middleware');
const orderController = require('../controllers/order.controller');

// Semua route koki memerlukan autentikasi dan role koki
router.use(authenticate);
router.use(checkRole('koki'));

// Melihat pesanan yang sudah dikonfirmasi
router.get('/orders/status/:status', orderController.getOrdersByStatus);

// Melihat detail pesanan
router.get('/orders/:id', orderController.getOrderDetails);

// Update status ke dimasak
router.patch('/orders/:id/cooking', (req, res) => {
  req.body.status = 'dimasak';
  orderController.updateOrderStatus(req, res);
});

// Update status ke siap
router.patch('/orders/:id/ready', (req, res) => {
  req.body.status = 'siap';
  orderController.updateOrderStatus(req, res);
});

module.exports = router;
