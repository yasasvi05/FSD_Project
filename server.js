// =====================================================
// VYANA - AI Mental Health Companion
// server.js - Main Entry Point
// Experiment 1: Node.js Environment Setup
// Experiment 4: HTTP Requests & Responses
// =====================================================

require('dotenv').config();
const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const chatRoutes = require('./routes/chat');
const moodRoutes = require('./routes/mood');
const selfcareRoutes = require('./routes/selfcare');
const adminRoutes = require('./routes/admin');
const profileRoutes = require('./routes/profile');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'vyana-secret-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

// Experiment 3: File system - create logs dir and log requests
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir);

app.use((req, res, next) => {
  const logEntry = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  fs.appendFile(path.join(logsDir, 'access.log'), logEntry, () => {});
  next();
});

// Experiment 5: MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/vyana')
  .then(() => { console.log('MongoDB connected'); seedSelfCare(); })
  .catch(err => console.log('MongoDB error:', err.message));

app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/chat', chatRoutes);
app.use('/mood', moodRoutes);
app.use('/selfcare', selfcareRoutes);
app.use('/admin', adminRoutes);
app.use('/profile', profileRoutes);

// Experiment 1: Welcome message
app.get('/', (req, res) => {
  if (req.session.userId) return res.redirect('/dashboard');
  res.sendFile(path.join(__dirname, 'public/pages/landing.html'));
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Welcome to VYANA – Your Mental Health Companion' });
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public/pages/404.html'));
});

app.listen(PORT, () => {
  console.log(`VYANA running on http://localhost:${PORT}`);
});

async function seedSelfCare() {
  try {
    const SelfCare = require('./models/SelfCare');
    const count = await SelfCare.countDocuments();
    if (count === 0) {
      await SelfCare.insertMany([
        { category: 'breathing', title: 'Box Breathing', description: 'Inhale 4s, Hold 4s, Exhale 4s, Hold 4s. Repeat 4 times.', mood: ['stressed', 'anxious'] },
        { category: 'affirmation', title: 'Daily Affirmation', description: 'I am enough exactly as I am.', mood: ['sad', 'neutral'] },
        { category: 'journal', title: 'Gratitude Journal', description: 'Write 3 things you are grateful for today.', mood: ['all'] },
        { category: 'grounding', title: '5-4-3-2-1 Technique', description: 'Name 5 things you see, 4 you hear, 3 you feel, 2 you smell, 1 you taste.', mood: ['anxious', 'stressed'] },
        { category: 'breathing', title: 'Deep Belly Breathing', description: 'Place hand on belly. Breathe in slowly for 5s, out for 5s.', mood: ['all'] },
        { category: 'affirmation', title: 'Strength Reminder', description: 'I have overcome challenges before and I will again.', mood: ['sad', 'stressed'] },
        { category: 'journal', title: 'Joy Reflection', description: 'What brought you joy today, no matter how small?', mood: ['all'] },
        { category: 'grounding', title: 'Cold Water Reset', description: 'Splash cool water on your face. Focus on the sensation.', mood: ['angry', 'stressed'] }
      ]);
      console.log('Self-care suggestions seeded');
    }
  } catch(e) { console.log('Seed error:', e.message); }
}

module.exports = app;

// Emergency page - no auth required
app.get('/emergency', (req, res) => {
  const path = require('path');
  res.sendFile(path.join(__dirname, 'public', 'pages', 'emergency.html'));
});
