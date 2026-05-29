const db = require('../config/db');
const fs = require('fs');
const path = require('path');

class MenuService {
  async getAllMenus() {
    const [menus] = await db.query(
      'SELECT id, name, description, price, category, subcategory, image_url, is_available, is_best_seller, is_new, created_at FROM menus ORDER BY category, subcategory, name'
    );
    return menus;
  }

  async getAvailableMenus() {
    const [menus] = await db.query(
      'SELECT id, name, description, price, category, subcategory, image_url, is_best_seller, is_new FROM menus WHERE is_available = 1 ORDER BY is_best_seller DESC, is_new DESC, category, subcategory, name'
    );
    return menus;
  }

  async getMenuById(menuId) {
    const [menus] = await db.query(
      'SELECT id, name, description, price, category, subcategory, image_url, is_available, is_best_seller, is_new FROM menus WHERE id = ?',
      [menuId]
    );
    return menus[0] || null;
  }

  async createMenu(name, description, price, category, subcategory, imageUrl) {
    const [result] = await db.query(
      'INSERT INTO menus (name, description, price, category, subcategory, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, price, category, subcategory, imageUrl]
    );
    return result.insertId;
  }

  async updateMenu(menuId, name, description, price, category, subcategory, imageUrl) {
    let query = 'UPDATE menus SET name = ?, description = ?, price = ?, category = ?, subcategory = ?';
    let params = [name, description, price, category, subcategory];

    if (imageUrl) {
      query += ', image_url = ?';
      params.push(imageUrl);
    }

    query += ' WHERE id = ?';
    params.push(menuId);

    const [result] = await db.query(query, params);
    return result.affectedRows > 0;
  }

  async toggleBestSeller(menuId) {
    const [result] = await db.query(
      'UPDATE menus SET is_best_seller = NOT is_best_seller WHERE id = ?',
      [menuId]
    );
    return result.affectedRows > 0;
  }

  async toggleNewMenu(menuId) {
    const [result] = await db.query(
      'UPDATE menus SET is_new = NOT is_new WHERE id = ?',
      [menuId]
    );
    return result.affectedRows > 0;
  }

  async deleteMenu(menuId, force = false) {
    // Check if menu is used in any orders (unless force delete)
    if (!force) {
      const [orders] = await db.query(
        'SELECT COUNT(*) as count FROM order_items WHERE menu_id = ?',
        [menuId]
      );

      if (orders[0].count > 0) {
        throw new Error('Menu tidak dapat dihapus karena sudah pernah dipesan. Gunakan toggle availability untuk menyembunyikan menu.');
      }
    }

    const menu = await this.getMenuById(menuId);

    if (menu && menu.image_url) {
      const imagePath = path.join(__dirname, '..', menu.image_url);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    const [result] = await db.query('DELETE FROM menus WHERE id = ?', [menuId]);
    return result.affectedRows > 0;
  }

  async toggleAvailability(menuId) {
    const [result] = await db.query(
      'UPDATE menus SET is_available = NOT is_available WHERE id = ?',
      [menuId]
    );
    return result.affectedRows > 0;
  }
}

module.exports = new MenuService();
