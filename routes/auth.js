const express = require('express');
const router = express.Router();
const User = require('../models/User');
const fs = require('fs');
const path = require('path');

router.get('/login', (req, res) => {
  if (req.session.userId) return res.redirect('/dashboard');
  res.sendFile(path.join(__dirname, '../public/pages/login.html'));
});

router.get('/register', (req, res) => {
  if (req.session.userId) return res.redirect('/dashboard');
  res.sendFile(path.join(__dirname, '../public/pages/register.html'));
});

// POST Register - Experiment 6: Create
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password)
      return res.status(400).json({ error: 'All fields are required' });
    if (password.length < 6)
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already registered' });
    const user = new User({ fullName, email, password });
    await user.save();
    // Experiment 3: write log
    const logEntry = `[${new Date().toISOString()}] Registered: ${email}\n`;
    fs.appendFile(path.join(__dirname, '../logs/users.log'), logEntry, () => {});
    req.session.userId = user._id;
    req.session.userName = user.fullName;
    req.session.role = user.role;
    res.json({ success: true, redirect: '/dashboard' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST Login - Experiment 2
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password are required' });
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ error: 'Invalid email or password' });
    // Use updateOne to avoid triggering full schema validation
    await User.updateOne({ _id: user._id }, { lastLogin: new Date() });
    req.session.userId = user._id;
    req.session.userName = user.fullName;
    req.session.role = user.role;
    res.json({ success: true, redirect: user.role === 'admin' ? '/admin' : '/dashboard' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

module.exports = router;

// Emergency page - accessible without login
const express2 = require('express');