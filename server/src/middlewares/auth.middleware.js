const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { error } = require('../utils/response');

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return error(res, 'Token tidak ditemukan', 401);
    }

    const token = authHeader.substring(7);
    
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return error(res, 'Token sudah kadaluarsa', 401);
    }
    return error(res, 'Token tidak valid', 401);
  }
};

module.exports = authenticate;
