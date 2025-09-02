const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const config = require('../config/auth.config');

exports.register = async (req, res, next) => {
  try {
    // Hash password
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    
    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      studentId: req.body.studentId
    });

    // Generate token
    const token = jwt.sign({ id: user.id }, config.secret, {
      expiresIn: 86400 // 24 hours
    });

    res.status(201).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        studentId: user.student_id,
        isAdmin: user.is_admin
      },
      token
    });
  } catch (error) {
    next(error);
  }
};
// In auth.controller.js
exports.login = async (req, res, next) => {
  try {
    // Input validation
    if (!req.body.email || !req.body.password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const email = req.body.email.trim();
    const password = req.body.password.trim();

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password cannot be empty' });
    }

    const user = await User.findByEmail(email);
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const passwordIsValid = await bcrypt.compare(password, user.password);
    
    if (!passwordIsValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user.id }, config.secret, {
      expiresIn: 86400 // 24 hours
    });

    res.status(200).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        studentId: user.student_id,
        isAdmin: user.is_admin
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error during login' });
  }
};

exports.verifyToken = async (req, res, next) => {
  try {
    const token = req.headers['x-access-token'];
    
    if (!token) {
      return res.status(403).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, config.secret);
    const user = await User.findById(decoded.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
};