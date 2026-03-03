
const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const MoodEntry = require('../models/MoodEntry');
const path = require('path');

router.get('/', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages/mood.html'));
});

// POST mood - Experiment 6: Create
router.post('/api/log', isAuthenticated, async (req, res) => {
  try {
    const { mood, note } = req.body;
    const entry = new MoodEntry({ userId: req.session.userId, mood, note });
    await entry.save();
    res.json({ success: true, entry });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET mood history - Experiment 7: Sort, Limit, Skip
router.get('/api/history', isAuthenticated, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 0;
    const limit = 10;
    const entries = await MoodEntry.find({ userId: req.session.userId })
      .sort({ date: -1 })
      .skip(page * limit)
      .limit(limit);
    res.json(entries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET week summary - Experiment 7: Count
router.get('/api/week', isAuthenticated, async (req, res) => {
  try {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const entries = await MoodEntry.find({ userId: req.session.userId, date: { $gte: weekAgo } })
      .sort({ date: -1 });
    const counts = {};
    entries.forEach(e => { counts[e.mood] = (counts[e.mood] || 0) + 1; });
    const total = await MoodEntry.countDocuments({ userId: req.session.userId });
    res.json({ entries, counts, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
