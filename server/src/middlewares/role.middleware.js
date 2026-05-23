const { error } = require('../utils/response');

const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return error(res, 'Akses ditolak', 403);
    }

    if (!allowedRoles.includes(req.user.role)) {
      return error(res, 'Anda tidak memiliki akses ke resource ini', 403);
    }

    next();
  };
};

module.exports = checkRole;
