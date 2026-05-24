const db = require('../config/db');
const { getOperationalDayStart } = require('../config/operational-hours');

/**
 * Generate order code dengan format: A1, B2, C3, D4, dst
 * Format: [Letter][Number]
 * - Letter: A-Z (cycle setiap 26 order)
 * - Number: Nomor urut order HARI INI (reset setiap jam 22:00)
 * - Reset setiap jam tutup restoran (22:00 / 10 PM)
 * 
 * Contoh:
 * Order 1 hari ini → A1
 * Order 2 hari ini → B2
 * Order 3 hari ini → C3
 * ...
 * Order 26 hari ini → Z26
 * Order 27 hari ini → A27
 */
const generateOrderToken = async () => {
  const maxRetries = 10;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      // Get operational day start time (jam 08:00 atau jam 22:00)
      const operationalDayStart = getOperationalDayStart();
      
      // Format untuk MySQL datetime
      const startDateTime = operationalDayStart.toISOString().slice(0, 19).replace('T', ' ');
      
      console.log(`🕐 Operational day start: ${startDateTime}`);
      
      // Count orders HARI INI (sejak operational day start)
      const [result] = await db.query(
        'SELECT COUNT(*) as count FROM orders WHERE created_at >= ?',
        [startDateTime]
      );
      
      const todayOrderCount = result[0].count;
      
      console.log(`📊 Total orders today: ${todayOrderCount}`);
      
      // Order number HARI INI (1, 2, 3, ...)
      const orderNumber = todayOrderCount + 1;
      
      // Letter cycles A-Z based on order number
      // Order 1 → A, Order 2 → B, ..., Order 26 → Z, Order 27 → A, ...
      const letterIndex = (orderNumber - 1) % 26;
      const letter = String.fromCharCode(65 + letterIndex); // 65 = 'A'
      
      // Combine: A1, B2, C3, ..., Z26, A27, B28, dst
      const orderCode = `${letter}${orderNumber}`;
      
      console.log(`🎯 Generated token: ${orderCode}`);
      
      // Check if token already exists (race condition protection)
      const [existing] = await db.query(
        'SELECT id FROM orders WHERE order_token = ?',
        [orderCode]
      );
      
      if (existing.length === 0) {
        // Token is unique, return it
        console.log(`✅ Token ${orderCode} is unique! (order #${orderNumber} today)`);
        return orderCode;
      }
      
      // Token exists, retry with delay
      console.log(`⚠️ Token ${orderCode} already exists, retrying... (attempt ${attempt + 1})`);
      await new Promise(resolve => setTimeout(resolve, 100)); // Wait 100ms before retry
      
    } catch (error) {
      console.error('❌ Error generating order token:', error);
    }
  }
  
  // If all retries failed, use random fallback
  const fallbackToken = 'Z' + Math.floor(Math.random() * 100);
  console.log(`⚠️ All retries failed, using fallback token: ${fallbackToken}`);
  return fallbackToken;
};

module.exports = {
  generateOrderToken
};

