
const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const path = require('path');

router.get('/', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages/dashboard.html'));
});

router.get('/api/info', isAuthenticated, (req, res) => {
  const hour = new Date().getHours();
  let greeting = 'Good morning';
  if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
  else if (hour >= 17) greeting = 'Good evening';
  res.json({ name: req.session.userName, greeting });
});

module.exports = router;
