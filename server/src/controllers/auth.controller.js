const authService = require('../services/auth.service');
const { success, error } = require('../utils/response');

class AuthController {
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return error(res, 'Email dan password harus diisi', 400);
      }

      const result = await authService.login(email, password);
      return success(res, result, 'Login berhasil');
    } catch (err) {
      return error(res, err.message, 401);
    }
  }

  async createUser(req, res) {
    try {
      const { email, password, name, role } = req.body;

      if (!email || !password || !name || !role) {
        return error(res, 'Semua field harus diisi', 400);
      }

      if (!['admin', 'pramusaji', 'koki'].includes(role)) {
        return error(res, 'Role tidak valid', 400);
      }

      const userId = await authService.createUser(email, password, name, role);
      return success(res, { id: userId }, 'User berhasil dibuat', 201);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getAllUsers(req, res) {
    try {
      const users = await authService.getAllUsers();
      return success(res, users);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async deleteUser(req, res) {
    try {
      const { id } = req.params;
      const deleted = await authService.deleteUser(id);

      if (!deleted) {
        return error(res, 'User tidak ditemukan', 404);
      }

      return success(res, null, 'User berhasil dihapus');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }
}

module.exports = new AuthController();
