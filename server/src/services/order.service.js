const db = require('../config/db');
const { generateOrderToken } = require('../utils/uuid');

class OrderService {
  async createOrder(tableNumber, items, paymentMethod = 'cash', customerLocation = null, customerLatitude = null, customerLongitude = null) {
    const connection = await db.getConnection();
    
    try {
      await connection.beginTransaction();

      const orderToken = await generateOrderToken();
      const paymentStatus = paymentMethod === 'cash' ? 'verified' : 'pending';
      
      // Insert order with all required fields including location
      const [orderResult] = await connection.query(
        'INSERT INTO orders (order_token, table_number, customer_location, customer_latitude, customer_longitude, status, payment_method, payment_status, total_price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [orderToken, tableNumber, customerLocation, customerLatitude, customerLongitude, 'baru', paymentMethod, paymentStatus, 0]
      );

      const orderId = orderResult.insertId;
      let totalPrice = 0;

      for (const item of items) {
        const [menus] = await connection.query(
          'SELECT price FROM menus WHERE id = ? AND is_available = 1',
          [item.menu_id]
        );

        if (menus.length === 0) {
          throw new Error(`Menu dengan ID ${item.menu_id} tidak tersedia`);
        }

        const price = menus[0].price;
        const subtotal = price * item.quantity;
        totalPrice += subtotal;

        await connection.query(
          'INSERT INTO order_items (order_id, menu_id, quantity, price, subtotal, notes) VALUES (?, ?, ?, ?, ?, ?)',
          [orderId, item.menu_id, item.quantity, price, subtotal, item.notes || null]
        );
      }

      await connection.query(
        'UPDATE orders SET total_price = ? WHERE id = ?',
        [totalPrice, orderId]
      );

      await connection.commit();

      return {
        order_id: orderId,
        order_token: orderToken,
        table_number: tableNumber,
        customer_location: customerLocation,
        total_price: totalPrice,
        payment_method: paymentMethod,
        payment_status: paymentStatus
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async getOrderByToken(orderToken) {
    const [orders] = await db.query(
      `SELECT o.id, o.order_token, o.table_number, o.customer_location, o.customer_latitude, o.customer_longitude,
              o.status, o.total_price, o.created_at,
              o.payment_method, o.payment_proof, o.payment_status,
              oi.id as item_id, oi.quantity, oi.price, oi.subtotal, oi.notes,
              m.name as menu_name, m.category
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN menus m ON oi.menu_id = m.id
       WHERE o.order_token = ?
       ORDER BY oi.id`,
      [orderToken]
    );

    if (orders.length === 0) {
      return null;
    }

    const order = {
      id: orders[0].id,
      order_token: orders[0].order_token,
      table_number: orders[0].table_number,
      customer_location: orders[0].customer_location,
      customer_latitude: orders[0].customer_latitude,
      customer_longitude: orders[0].customer_longitude,
      status: orders[0].status,
      total_price: orders[0].total_price,
      payment_method: orders[0].payment_method,
      payment_proof: orders[0].payment_proof,
      payment_status: orders[0].payment_status,
      created_at: orders[0].created_at,
      items: []
    };

    orders.forEach(row => {
      if (row.item_id) {
        order.items.push({
          id: row.item_id,
          menu_name: row.menu_name || '[Menu Dihapus]',
          category: row.category || 'N/A',
          quantity: row.quantity,
          price: row.price,
          subtotal: row.subtotal,
          notes: row.notes
        });
      }
    });

    return order;
  }

  async getAllOrders() {
    const [orders] = await db.query(
      `SELECT o.id, o.order_token, o.table_number, o.customer_location, o.status, o.total_price, o.created_at,
              o.payment_method, o.payment_status,
              COUNT(oi.id) as item_count
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       GROUP BY o.id
       ORDER BY o.created_at DESC`
    );
    return orders;
  }

  async getOrdersByStatus(status) {
    const [orders] = await db.query(
      `SELECT o.id, o.order_token, o.table_number, o.customer_location, o.status, o.total_price, o.created_at,
              o.payment_method, o.payment_status,
              COUNT(oi.id) as item_count
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       WHERE o.status = ?
       GROUP BY o.id
       ORDER BY o.created_at ASC`,
      [status]
    );
    return orders;
  }

  async getOrderDetails(orderId) {
    const [orders] = await db.query(
      `SELECT o.id, o.order_token, o.table_number, o.customer_location, o.customer_latitude, o.customer_longitude,
              o.status, o.total_price, o.created_at,
              o.payment_method, o.payment_proof, o.payment_status,
              oi.id as item_id, oi.quantity, oi.price, oi.subtotal, oi.notes,
              m.name as menu_name, m.category
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN menus m ON oi.menu_id = m.id
       WHERE o.id = ?
       ORDER BY oi.id`,
      [orderId]
    );

    if (orders.length === 0) {
      return null;
    }

    const order = {
      id: orders[0].id,
      order_token: orders[0].order_token,
      table_number: orders[0].table_number,
      customer_location: orders[0].customer_location,
      customer_latitude: orders[0].customer_latitude,
      customer_longitude: orders[0].customer_longitude,
      status: orders[0].status,
      total_price: orders[0].total_price,
      payment_method: orders[0].payment_method,
      payment_proof: orders[0].payment_proof,
      payment_status: orders[0].payment_status,
      created_at: orders[0].created_at,
      items: []
    };

    orders.forEach(row => {
      if (row.item_id) {
        order.items.push({
          id: row.item_id,
          menu_name: row.menu_name || '[Menu Dihapus]',
          category: row.category || 'N/A',
          quantity: row.quantity,
          price: row.price,
          subtotal: row.subtotal,
          notes: row.notes
        });
      }
    });

    return order;
  }

  async updateOrderStatus(orderId, status) {
    const [result] = await db.query(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, orderId]
    );
    return result.affectedRows > 0;
  }

  async uploadPaymentProof(orderId, proofPath) {
    const [result] = await db.query(
      'UPDATE orders SET payment_proof = ? WHERE id = ?',
      [proofPath, orderId]
    );
    return result.affectedRows > 0;
  }

  async verifyPayment(orderId, isApproved) {
    const connection = await db.getConnection();
    
    try {
      await connection.beginTransaction();
      
      const newStatus = isApproved ? 'verified' : 'rejected';
      
      // Update payment status
      await connection.query(
        'UPDATE orders SET payment_status = ? WHERE id = ?',
        [newStatus, orderId]
      );
      
      // Jika payment disetujui, hapus data lokasi untuk hemat database
      if (isApproved) {
        await connection.query(
          'UPDATE orders SET customer_location = NULL, customer_latitude = NULL, customer_longitude = NULL WHERE id = ?',
          [orderId]
        );
        console.log(`✅ Payment verified for order #${orderId}, location data cleared for privacy`);
      }
      
      await connection.commit();
      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async getPendingPayments() {
    const [orders] = await db.query(
      `SELECT o.id, o.order_token, o.table_number, o.customer_location, o.customer_latitude, o.customer_longitude,
              o.total_price, o.payment_proof, o.created_at,
              COUNT(oi.id) as item_count
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       WHERE o.payment_method = 'qris' AND o.payment_status = 'pending'
       GROUP BY o.id
       ORDER BY o.created_at ASC`
    );
    return orders;
  }

  async getDailyReport() {
    // Get total orders and revenue
    const [summary] = await db.query(
      `SELECT 
        COUNT(DISTINCT o.id) as total_orders,
        COALESCE(SUM(o.total_price), 0) as total_revenue
       FROM orders o
       WHERE DATE(o.created_at) = CURDATE() AND o.status = 'siap'`
    );
    
    // Get top selling menus
    const [topMenus] = await db.query(
      `SELECT 
        m.name as menu_name,
        SUM(oi.quantity) as total_sold
       FROM orders o
       JOIN order_items oi ON o.id = oi.order_id
       JOIN menus m ON oi.menu_id = m.id
       WHERE DATE(o.created_at) = CURDATE() AND o.status = 'siap'
       GROUP BY m.id, m.name
       ORDER BY total_sold DESC
       LIMIT 10`
    );
    
    // Get hourly orders for chart
    const [hourlyOrders] = await db.query(
      `SELECT 
        HOUR(o.created_at) as hour,
        COUNT(o.id) as order_count
       FROM orders o
       WHERE DATE(o.created_at) = CURDATE() AND o.status = 'siap'
       GROUP BY HOUR(o.created_at)
       ORDER BY hour`
    );
    
    return {
      total_orders: summary[0].total_orders,
      total_revenue: summary[0].total_revenue,
      top_menus: topMenus,
      hourly_orders: hourlyOrders
    };
  }

  async getPeriodReport(days = 7) {
    // Get total orders and revenue for period
    const [summary] = await db.query(
      `SELECT 
        COUNT(DISTINCT o.id) as total_orders,
        COALESCE(SUM(o.total_price), 0) as total_revenue
       FROM orders o
       WHERE o.created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY) 
       AND o.status = 'siap'`,
      [days]
    );
    
    // Get sales by category for period
    const [categoryData] = await db.query(
      `SELECT 
        m.category,
        COUNT(DISTINCT o.id) as order_count,
        SUM(oi.quantity) as total_quantity,
        COALESCE(SUM(oi.subtotal), 0) as total_revenue
       FROM orders o
       JOIN order_items oi ON o.id = oi.order_id
       JOIN menus m ON oi.menu_id = m.id
       WHERE o.created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
       AND o.status = 'siap'
       GROUP BY m.category
       ORDER BY total_revenue DESC`,
      [days]
    );
    
    return {
      period_days: days,
      total_orders: summary[0].total_orders,
      total_revenue: summary[0].total_revenue,
      avg_per_day: summary[0].total_revenue / days,
      category_data: categoryData
    };
  }
}

module.exports = new OrderService();
