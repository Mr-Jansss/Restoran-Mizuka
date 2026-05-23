const db = require('../config/db');
const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { hashPassword, comparePassword } = require('../utils/hash');

class AuthService {
  async login(email, password) {
    const [users] = await db.query(
      'SELECT id, email, name, role, password FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      throw new Error('Email atau password salah');
    }

    const user = users[0];
    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Email atau password salah');
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    };
  }

  async createUser(email, password, name, role) {
    const hashedPassword = await hashPassword(password);
    
    const [result] = await db.query(
      'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
      [email, hashedPassword, name, role]
    );

    return result.insertId;
  }

  async getAllUsers() {
    const [users] = await db.query(
      'SELECT id, email, name, role, created_at FROM users ORDER BY created_at DESC'
    );
    return users;
  }

  async deleteUser(userId) {
    const [result] = await db.query('DELETE FROM users WHERE id = ?', [userId]);
    return result.affectedRows > 0;
  }
}

module.exports = new AuthService();
