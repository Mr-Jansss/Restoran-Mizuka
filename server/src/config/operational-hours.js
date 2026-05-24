/**
 * Restaurant Operational Hours Configuration
 * 
 * Token order akan reset setiap jam tutup restoran
 * Contoh: Jika tutup jam 22:00, maka jam 22:00 token kembali ke A1
 */

const OPERATIONAL_HOURS = {
  // Jam buka restoran (24-hour format)
  OPEN_HOUR: 8,    // 08:00 AM
  
  // Jam tutup restoran (24-hour format)
  CLOSE_HOUR: 22,  // 10:00 PM (22:00)
  
  // Timezone (Indonesia Western Time)
  TIMEZONE: 'Asia/Jakarta'
};

/**
 * Check if restaurant is currently open
 * @returns {boolean}
 */
const isRestaurantOpen = () => {
  const now = new Date();
  const currentHour = now.getHours();
  
  return currentHour >= OPERATIONAL_HOURS.OPEN_HOUR && 
         currentHour < OPERATIONAL_HOURS.CLOSE_HOUR;
};

/**
 * Get current operational day start time
 * @returns {Date}
 */
const getOperationalDayStart = () => {
  const now = new Date();
  const currentHour = now.getHours();
  
  let operationalDayStart;
  
  if (currentHour >= OPERATIONAL_HOURS.CLOSE_HOUR) {
    // After closing time, next operational day starts tomorrow at opening time
    operationalDayStart = new Date(now);
    operationalDayStart.setDate(operationalDayStart.getDate() + 1);
    operationalDayStart.setHours(OPERATIONAL_HOURS.OPEN_HOUR, 0, 0, 0);
  } else {
    // Before closing time, use today's opening time
    operationalDayStart = new Date(now);
    operationalDayStart.setHours(OPERATIONAL_HOURS.OPEN_HOUR, 0, 0, 0);
  }
  
  return operationalDayStart;
};

/**
 * Get formatted operational hours for display
 * @returns {string}
 */
const getOperationalHoursDisplay = () => {
  const openTime = `${OPERATIONAL_HOURS.OPEN_HOUR.toString().padStart(2, '0')}:00`;
  const closeTime = `${OPERATIONAL_HOURS.CLOSE_HOUR.toString().padStart(2, '0')}:00`;
  return `${openTime} - ${closeTime}`;
};

module.exports = {
  OPERATIONAL_HOURS,
  isRestaurantOpen,
  getOperationalDayStart,
  getOperationalHoursDisplay
};
