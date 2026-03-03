
const express = require('express');
const router = express.Router();
const { isAuthenticated, isAdmin } = require('../middleware/auth');
const User = require('../models/User');
const Chat = require('../models/Chat');
const MoodEntry = require('../models/MoodEntry');
const SelfCare = require('../models/SelfCare');
const path = require('path');
const fs = require('fs');

router.get('/', isAuthenticated, isAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages/admin.html'));
});

// GET dashboard stats - Experiment 7: Count
router.get('/api/stats', isAuthenticated, isAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const today = new Date(); today.setHours(0,0,0,0);
    const chatsToday = await Chat.countDocuments({ updatedAt: { $gte: today } });
    const totalMoods = await MoodEntry.countDocuments();
    res.json({ totalUsers, chatsToday, totalMoods });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET recent users - Experiment 7: Sort, Limit
router.get('/api/users', isAuthenticated, isAdmin, async (req, res) => {
  try {
    const users = await User.find({ role: 'user' })
      .sort({ createdAt: -1 })
      .limit(20)
      .select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET server logs - Experiment 3: File read
router.get('/api/logs', isAuthenticated, isAdmin, (req, res) => {
  try {
    const logPath = path.join(__dirname, '../logs/access.log');
    if (!fs.existsSync(logPath)) return res.json({ logs: 'No logs yet' });
    const content = fs.readFileSync(logPath, 'utf8');
    const lines = content.trim().split('\n').slice(-50);
    res.json({ logs: lines });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE user - Experiment 6: Delete
router.delete('/api/users/:id', isAuthenticated, isAdmin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
