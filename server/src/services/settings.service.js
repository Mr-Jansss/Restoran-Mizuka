const db = require('../config/db');

class SettingsService {
  async getSetting(key) {
    const [rows] = await db.query(
      'SELECT setting_value FROM settings WHERE setting_key = ?',
      [key]
    );
    return rows.length > 0 ? rows[0].setting_value : null;
  }

  async setSetting(key, value) {
    await db.query(
      'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
      [key, value, value]
    );
    return true;
  }

  async getQrisImage() {
    return await this.getSetting('qris_image');
  }

  async setQrisImage(imagePath) {
    return await this.setSetting('qris_image', imagePath);
  }
}

module.exports = new SettingsService();
