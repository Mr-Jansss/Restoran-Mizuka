const menuService = require('../services/menu.service');
const { success, error } = require('../utils/response');

class MenuController {
  async getAllMenus(req, res) {
    try {
      const menus = await menuService.getAllMenus();
      return success(res, menus);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getAvailableMenus(req, res) {
    try {
      const menus = await menuService.getAvailableMenus();
      return success(res, menus);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getMenuById(req, res) {
    try {
      const { id } = req.params;
      const menu = await menuService.getMenuById(id);

      if (!menu) {
        return error(res, 'Menu tidak ditemukan', 404);
      }

      return success(res, menu);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async createMenu(req, res) {
    try {
      console.log('=== CREATE MENU CONTROLLER START ===');
      const { name, description, price, category, subcategory } = req.body;

      console.log('📝 Request body:', req.body);
      console.log('📸 Request file:', req.file);

      if (!name || !price || !category) {
        return error(res, 'Nama, harga, dan kategori harus diisi', 400);
      }

      const imageUrl = req.file ? `/uploads/menus/${req.file.filename}` : null;
      console.log('🖼️ Image URL to save:', imageUrl);
      
      const menuId = await menuService.createMenu(name, description, price, category, subcategory || null, imageUrl);

      console.log('✅ Menu created with ID:', menuId);
      console.log('=== CREATE MENU CONTROLLER END ===');

      return success(res, { id: menuId }, 'Menu berhasil ditambahkan', 201);
    } catch (err) {
      console.error('❌ Error in createMenu:', err);
      return error(res, err.message, 500);
    }
  }

  async updateMenu(req, res) {
    try {
      const { id } = req.params;
      const { name, description, price, category, subcategory } = req.body;

      if (!name || !price || !category) {
        return error(res, 'Nama, harga, dan kategori harus diisi', 400);
      }

      const imageUrl = req.file ? `/uploads/menus/${req.file.filename}` : null;
      const updated = await menuService.updateMenu(id, name, description, price, category, subcategory || null, imageUrl);

      if (!updated) {
        return error(res, 'Menu tidak ditemukan', 404);
      }

      return success(res, null, 'Menu berhasil diupdate');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async deleteMenu(req, res) {
    try {
      const { id } = req.params;
      const { force } = req.query; // Get force parameter from query string

      const deleted = await menuService.deleteMenu(id, force === 'true');

      if (!deleted) {
        return error(res, 'Menu tidak ditemukan', 404);
      }

      return success(res, null, 'Menu berhasil dihapus');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async toggleAvailability(req, res) {
    try {
      const { id } = req.params;
      const updated = await menuService.toggleAvailability(id);

      if (!updated) {
        return error(res, 'Menu tidak ditemukan', 404);
      }

      return success(res, null, 'Status ketersediaan menu berhasil diubah');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async toggleBestSeller(req, res) {
    try {
      const { id } = req.params;
      const updated = await menuService.toggleBestSeller(id);

      if (!updated) {
        return error(res, 'Menu tidak ditemukan', 404);
      }

      return success(res, null, 'Status best seller berhasil diubah');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async toggleNewMenu(req, res) {
    try {
      const { id } = req.params;
      const updated = await menuService.toggleNewMenu(id);

      if (!updated) {
        return error(res, 'Menu tidak ditemukan', 404);
      }

      return success(res, null, 'Status menu baru berhasil diubah');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }
}

module.exports = new MenuController();
