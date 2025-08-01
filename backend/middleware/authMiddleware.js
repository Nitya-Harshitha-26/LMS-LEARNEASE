// backend/middleware/authMiddleware.js

const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 👉 Verifies JWT token from Authorization header: "Bearer <token>"
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      console.log('👉 Got token:', token);

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('👉 Decoded token:', decoded);

      req.user = await User.findById(decoded.id).select('-password');
      console.log('👉 DB user:', req.user);

      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      next();
    } catch (error) {
      console.error('JWT verify failed:', error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    console.log('👉 No token found in headers');
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};







// 👉 Allows only Admin users
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Admins only' });
  }
};

// 👉 Allows only Teacher users
const isTeacher = (req, res, next) => {
  if (req.user && req.user.role === 'teacher') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Teachers only' });
  }
};

// 👉 Allows only Student users
const isStudent = (req, res, next) => {
  if (req.user && req.user.role === 'student') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Students only' });
  }
};

module.exports = { protect, isAdmin, isTeacher, isStudent };
