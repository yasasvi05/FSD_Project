// Seed database with initial self-care data and admin user
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const SelfCare = require('../models/SelfCare');

const selfCareData = [
  { category: 'breathing', title: 'Box Breathing', description: 'A powerful technique to reduce stress and anxiety instantly.', emoji: 'lungs', duration: '5 minutes', moodTags: ['stressed','anxious','all'], steps: ['Inhale slowly for 4 counts', 'Hold your breath for 4 counts', 'Exhale slowly for 4 counts', 'Hold empty for 4 counts', 'Repeat 4 times'] },
  { category: 'grounding', title: '5-4-3-2-1 Technique', description: 'Ground yourself in the present moment using your senses.', emoji: 'anchor', duration: '3 minutes', moodTags: ['anxious','stressed','angry'], steps: ['Name 5 things you can SEE', 'Name 4 things you can TOUCH', 'Name 3 things you can HEAR', 'Name 2 things you can SMELL', 'Name 1 thing you can TASTE'] },
  { category: 'affirmation', title: 'Daily Affirmation', description: 'Positive affirmations to rewire your mindset.', emoji: 'star', duration: '2 minutes', moodTags: ['sad','neutral','all'], steps: ['Find a quiet space', 'Look in a mirror if possible', 'Say: I am enough exactly as I am', 'Say: I deserve love and kindness', 'Say: I am growing stronger every day'] },
  { category: 'journaling', title: 'Gratitude Journal', description: 'Write down things you are grateful for to shift perspective.', emoji: 'book', duration: '10 minutes', moodTags: ['sad','neutral','all'], steps: ['Open your journal or notes app', 'Write 3 things you are grateful for today', 'Write why each one matters to you', 'Read it back slowly', 'Notice how you feel after'] },
  { category: 'meditation', title: 'Body Scan Meditation', description: 'Release tension from head to toe with mindful awareness.', emoji: 'peace', duration: '10 minutes', moodTags: ['stressed','tired','all'], steps: ['Lie down comfortably', 'Close your eyes and breathe deeply', 'Start at the top of your head', 'Slowly move attention down your body', 'Release any tension you find'] },
  { category: 'exercise', title: 'Quick Mood Boost Walk', description: 'Even a 10-minute walk can significantly improve your mood.', emoji: 'walk', duration: '10 minutes', moodTags: ['sad','angry','stressed'], steps: ['Put on comfortable shoes', 'Step outside if possible', 'Walk at a comfortable pace', 'Notice the world around you', 'Return feeling refreshed'] }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vyana');
    console.log('Connected to MongoDB');
    await SelfCare.deleteMany({});
    await SelfCare.insertMany(selfCareData);
    console.log('Self-care data seeded!');
    const adminExists = await User.findOne({ email: 'admin@vyana.com' });
    if (!adminExists) {
      const admin = new User({ fullName: 'VYANA Admin', email: 'admin@vyana.com', password: 'admin123', role: 'admin' });
      await admin.save();
      console.log('Admin user created: admin@vyana.com / admin123');
    }
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
