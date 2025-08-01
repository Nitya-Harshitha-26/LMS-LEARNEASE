const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { protect, isAdmin } = require('../middleware/authMiddleware'); // ✅ UNCOMMENTED

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// ✅ Register
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'student',
    });

    if (user) {
      const token = generateToken(user._id);
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    let isMatch = false;
    try {
      isMatch = await user.matchPassword(password);
    } catch (err) {
      console.error('Error comparing password:', err);
      return res.status(500).json({ message: 'Error comparing password' });
    }

    if (isMatch) {
      return res.json({
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token: generateToken(user._id),
      });
    } else {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (err) {
    console.error('Login route failed:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Test if file is mounted correctly
router.get('/ping', (req, res) => {
  res.send('pong!');
});

// ✅ Admin: Get all users
//router.get('/', protect, isAdmin, async (req, res) => {
router.get('/', async (req, res) => {  
  try {
    const users = await User.find().select('-password'); // ✅ Hide hashed passwords
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
