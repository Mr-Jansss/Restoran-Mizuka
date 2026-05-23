const db = require('../config/db');

/**
 * Generate order code dengan format: A12, B13, C14, dst
 * Format: [Letter][Number]
 * - Letter: A-Z (26 huruf)
 * - Number: Nomor urut hari ini
 * - Reset setiap hari
 */
const generateOrderToken = async () => {
  try {
    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    
    // Count orders created today
    const [result] = await db.query(
      'SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = ?',
      [today]
    );
    
    const todayCount = result[0].count;
    
    // Calculate letter (A-Z cycle)
    const letterIndex = todayCount % 26;
    const letter = String.fromCharCode(65 + letterIndex); // 65 = 'A'
    
    // Calculate number (starts from 1)
    const number = todayCount + 1;
    
    // Combine: A1, B2, C3, ..., Z26, A27, B28, dst
    const orderCode = `${letter}${number}`;
    
    return orderCode;
  } catch (error) {
    console.error('Error generating order token:', error);
    // Fallback to random if error
    return 'X' + Math.floor(100 + Math.random() * 900).toString();
  }
};

module.exports = {
  generateOrderToken
};

