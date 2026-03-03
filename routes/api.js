const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');

router.get('/health', (req, res) => {
  res.json({ status: 'ok', app: 'VYANA', version: '1.0.0', timestamp: new Date() });
});

router.get('/emergency-contacts', (req, res) => {
  res.json({
    success: true,
    contacts: [
      { name: 'National Suicide Prevention Lifeline', phone: '1-800-273-8255', available: '24/7' },
      { name: 'Crisis Text Line', text: 'Text HOME to 741741', available: '24/7' },
      { name: 'SAMHSA Helpline', phone: '1-800-662-4357', available: '24/7' },
      { name: 'International Association for Suicide Prevention', url: 'https://www.iasp.info/resources/Crisis_Centres/' }
    ]
  });
});

router.get('/me', isAuthenticated, (req, res) => {
  res.json({ success: true, user: req.session.user });
});

module.exports = router;
