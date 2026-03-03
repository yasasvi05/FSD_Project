
const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const User = require('../models/User');
const MoodEntry = require('../models/MoodEntry');
const Chat = require('../models/Chat');
const path = require('path');

router.get('/', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages/profile.html'));
});

// GET profile data - Experiment 6: Read, Experiment 7: Count
router.get('/api/data', isAuthenticated, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId).select('-password');
    const moodsTracked = await MoodEntry.countDocuments({ userId: req.session.userId });
    const chatsCount = await Chat.countDocuments({ userId: req.session.userId });
    const daysSince = Math.floor((Date.now() - user.createdAt) / (1000*60*60*24));
    res.json({ user, stats: { daysActive: daysSince, chats: chatsCount, moodsTracked } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update profile - Experiment 6: Update
router.put('/api/update', isAuthenticated, async (req, res) => {
  try {
    const { fullName, email } = req.body;
    const user = await User.findByIdAndUpdate(req.session.userId, { fullName, email }, { new: true }).select('-password');
    req.session.userName = user.fullName;
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE account - Experiment 6: Delete
router.delete('/api/delete', isAuthenticated, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.session.userId);
    await Chat.deleteMany({ userId: req.session.userId });
    await MoodEntry.deleteMany({ userId: req.session.userId });
    req.session.destroy(() => res.json({ success: true }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
