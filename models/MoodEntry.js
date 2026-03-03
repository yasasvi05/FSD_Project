// VYANA - Mood Entry Model
// Experiment 5,6,7: MongoDB operations
const mongoose = require('mongoose');

const moodEntrySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mood: {
    type: String,
    enum: ['happy', 'sad', 'angry', 'stressed', 'calm', 'neutral', 'anxious'],
    required: true
  },
  note: { type: String, default: '' },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MoodEntry', moodEntrySchema);
