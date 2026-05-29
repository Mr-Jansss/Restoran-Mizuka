const express = require('express');
const router = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const checkRole = require('../middlewares/role.middleware');
const { uploadSingle } = require('../middlewares/upload.middleware');
const { uploadQris } = require('../config/multer-qris');
const menuController = require('../controllers/menu.controller');
const authController = require('../controllers/auth.controller');
const orderController = require('../controllers/order.controller');
const reportController = require('../controllers/report.controller');
const settingsController = require('../controllers/settings.controller');

// Semua route admin memerlukan autentikasi dan role admin
router.use(authenticate);
router.use(checkRole('admin'));

// Menu management
router.get('/menus', menuController.getAllMenus);
router.get('/menus/:id', menuController.getMenuById);
router.post('/menus', uploadSingle('image'), menuController.createMenu);
router.put('/menus/:id', uploadSingle('image'), menuController.updateMenu);
router.delete('/menus/:id', menuController.deleteMenu);
router.patch('/menus/:id/toggle', menuController.toggleAvailability);
router.patch('/menus/:id/toggle-bestseller', menuController.toggleBestSeller);
router.patch('/menus/:id/toggle-new', menuController.toggleNewMenu);

// User management
router.get('/users', authController.getAllUsers);
router.post('/users', authController.createUser);
router.delete('/users/:id', authController.deleteUser);

// Order management
router.get('/orders', orderController.getAllOrders);
router.get('/orders/:id', orderController.getOrderDetails);

// Reports
router.get('/reports/daily', reportController.getDailyReport);
router.get('/reports/period', reportController.getPeriodReport);

// QRIS Settings
router.get('/settings/qris', settingsController.getQrisImage);
router.post('/settings/qris', uploadQris.single('qris_image'), settingsController.uploadQrisImage);

module.exports = router;
