const settingsService = require('../services/settings.service');
const { success, error } = require('../utils/response');
const path = require('path');
const fs = require('fs').promises;

class SettingsController {
  async getQrisImage(req, res) {
    try {
      const imagePath = await settingsService.getQrisImage();
      
      // Return consistent format with data wrapper
      return success(res, { 
        qris_image: imagePath 
      });
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async uploadQrisImage(req, res) {
    try {
      if (!req.file) {
        return error(res, 'File QR code harus diupload', 400);
      }

      const imagePath = `/uploads/qris/${req.file.filename}`;
      
      // Delete old QR code if exists
      const oldImage = await settingsService.getQrisImage();
      if (oldImage) {
        const oldPath = path.join(__dirname, '../../', oldImage);
        try {
          await fs.unlink(oldPath);
        } catch (err) {
          // Ignore if file doesn't exist
        }
      }

      await settingsService.setQrisImage(imagePath);
      return success(res, { qris_image: imagePath }, 'QR code berhasil diupload');
    } catch (err) {
      return error(res, err.message, 500);
    }
  }
}

module.exports = new SettingsController();
