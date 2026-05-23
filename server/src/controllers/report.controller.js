const orderService = require('../services/order.service');
const { success, error } = require('../utils/response');

class ReportController {
  async getDailyReport(req, res) {
    try {
      const report = await orderService.getDailyReport();

      return success(res, report);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }

  async getPeriodReport(req, res) {
    try {
      const days = parseInt(req.query.days) || 7;
      
      if (days < 1 || days > 365) {
        return error(res, 'Days must be between 1 and 365', 400);
      }

      const report = await orderService.getPeriodReport(days);

      return success(res, report);
    } catch (err) {
      return error(res, err.message, 500);
    }
  }
}

module.exports = new ReportController();
