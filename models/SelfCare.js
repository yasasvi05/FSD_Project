// VYANA - Self Care Suggestion Model
const mongoose = require('mongoose');

const selfCareSchema = new mongoose.Schema({
  category: { type: String, enum: ['breathing', 'affirmation', 'journal', 'grounding'], required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  mood: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SelfCare', selfCareSchema);
