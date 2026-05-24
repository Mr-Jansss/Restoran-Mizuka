const orderService = require('../services/order.service');
const { success, error } = require('../utils/response');

class OrderController {
  async createOrder(req, res) {
    try {
      const { table_number, items, payment_method, customer_location, customer_latitude, customer_longitude } = req.body;

      if (!table_number || !items || !Array.isArray(items) || items.length === 0) {
        return error(res, 'Nomor meja dan items harus diisi', 400);
      }

      // Validasi lokasi pelanggan - WAJIB untuk mencegah fake order
      if (!customer_location || !customer_latitude || !customer_longitude) {
        return error(res, 'Lokasi pelanggan harus diaktifkan untuk melakukan pemesanan', 400);
      }

      const validPaymentMethods = ['cash', 'qris'];
      const paymentMethod = payment_method && validPaymentMethods.includes(payment_method) ? payment_method : 'cash';

      for (const item of items) {
        if (!item.menu_id || !item.quantity || item.quantity < 1) {
          return error(res, 'Setiap item harus memiliki menu_id dan quantity yang valid', 400);
        }
      }

      const order = await orderService.createOrder(
        table_number, 
        items, 
        paymentMethod,
        customer_location,
        customer_latitude,
        customer_longitude
      );
      return success(res, order, 'Pesanan berhasil dibuat', 201);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getOrderByToken(req, res) {
    try {
      const { token } = req.params;
      const order = await orderService.getOrderByToken(token);

      if (!order) {
        return error(res, 'Pesanan tidak ditemukan', 404);
      }

      return success(res, order);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getAllOrders(req, res) {
    try {
      const orders = await orderService.getAllOrders();
      return success(res, orders);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getOrdersByStatus(req, res) {
    try {
      const { status } = req.params;
      const orders = await orderService.getOrdersByStatus(status);
      return success(res, orders);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getOrderDetails(req, res) {
    try {
      const { id } = req.params;
      const order = await orderService.getOrderDetails(id);

      if (!order) {
        return error(res, 'Pesanan tidak ditemukan', 404);
      }

      return success(res, order);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async updateOrderStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const validStatuses = ['baru', 'dikonfirmasi', 'dimasak', 'siap', 'dibatalkan'];
      if (!status || !validStatuses.includes(status)) {
        return error(res, 'Status tidak valid', 400);
      }

      const updated = await orderService.updateOrderStatus(id, status);

      if (!updated) {
        return error(res, 'Pesanan tidak ditemukan', 404);
      }

      return success(res, null, 'Status pesanan berhasil diupdate');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async uploadPaymentProof(req, res) {
    try {
      const { token } = req.params;

      if (!req.file) {
        return error(res, 'File bukti pembayaran harus diupload', 400);
      }

      const order = await orderService.getOrderByToken(token);
      if (!order) {
        return error(res, 'Pesanan tidak ditemukan', 404);
      }

      const proofPath = `/uploads/payment-proofs/${req.file.filename}`;
      await orderService.uploadPaymentProof(order.id, proofPath);

      return success(res, { payment_proof: proofPath }, 'Bukti pembayaran berhasil diupload');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async verifyPayment(req, res) {
    try {
      const { id } = req.params;
      const { is_approved } = req.body;

      if (typeof is_approved !== 'boolean') {
        return error(res, 'is_approved harus berupa boolean', 400);
      }

      const updated = await orderService.verifyPayment(id, is_approved);

      if (!updated) {
        return error(res, 'Pesanan tidak ditemukan', 404);
      }

      return success(res, null, is_approved ? 'Pembayaran disetujui' : 'Pembayaran ditolak');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getPendingPayments(req, res) {
    try {
      const orders = await orderService.getPendingPayments();
      return success(res, orders);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }
}

module.exports = new OrderController();
