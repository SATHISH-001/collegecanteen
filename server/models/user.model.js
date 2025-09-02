const db = require('../config/db');

class User {
  static async create({ name, email, password, studentId, isAdmin = false }) {
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, student_id, is_admin) VALUES (?, ?, ?, ?, ?)',
      [name, email, password, studentId, isAdmin]
    );
    return this.findById(result.insertId);
  }

static async findByEmail(email) {
  if (!email) {
    throw new Error('Email parameter is required');
  }
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email.trim()]);
  return rows[0];
}
  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = User;