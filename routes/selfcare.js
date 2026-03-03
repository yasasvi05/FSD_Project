
const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const SelfCare = require('../models/SelfCare');
const path = require('path');

router.get('/', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages/selfcare.html'));
});

router.get('/emergency', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages/emergency.html'));
});

// GET suggestions by mood
router.get('/api/suggestions', async (req, res) => {
  try {
    const { mood } = req.query;
    const query = mood ? { $or: [{ mood: mood }, { mood: 'all' }] } : {};
    const suggestions = await SelfCare.find(query).limit(6);
    res.json(suggestions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Update suggestion - Experiment 6: Update
router.put('/api/:id', async (req, res) => {
  try {
    const updated = await SelfCare.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
