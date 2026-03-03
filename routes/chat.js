
const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const Chat = require('../models/Chat');
const path = require('path');

router.get('/', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages/chat.html'));
});

router.get('/history', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages/chat-history.html'));
});

// Experiment 7: Sort, Limit
router.get('/api/history', isAuthenticated, async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.session.userId })
      .sort({ updatedAt: -1 })
      .limit(20)
      .select('title updatedAt messages pinned');
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single chat - Experiment 6: Read
router.get('/api/:id', isAuthenticated, async (req, res) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.id, userId: req.session.userId });
    if (!chat) return res.status(404).json({ error: 'Chat not found' });
    res.json(chat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new chat / message - Experiment 6: Create + AI reply
router.post('/api/send', isAuthenticated, async (req, res) => {
  try {
    const { chatId, message } = req.body;
    let chat;
    if (chatId) {
      chat = await Chat.findOne({ _id: chatId, userId: req.session.userId });
    }
    if (!chat) {
      chat = new Chat({ userId: req.session.userId, title: message.slice(0, 40) + '...', messages: [] });
    }
    chat.messages.push({ sender: 'user', text: message });

    // AI response using empathetic rules
    const aiReply = generateEmpathyResponse(message);
    chat.messages.push({ sender: 'vyana', text: aiReply });
    await chat.save();
    res.json({ chatId: chat._id, reply: aiReply });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE chat - Experiment 6: Delete
router.delete('/api/:id', isAuthenticated, async (req, res) => {
  try {
    await Chat.deleteOne({ _id: req.params.id, userId: req.session.userId });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH pin chat - Experiment 6: Update
router.patch('/api/:id/pin', isAuthenticated, async (req, res) => {
  try {
    const chat = await Chat.findOneAndUpdate(
      { _id: req.params.id, userId: req.session.userId },
      { pinned: true },
      { new: true }
    );
    res.json(chat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

function generateEmpathyResponse(userMessage) {
  const msg = userMessage.toLowerCase();
  if (msg.includes('suicid') || msg.includes('kill myself') || msg.includes('end my life')) {
    return "I hear that you are in a lot of pain right now. Please reach out to a crisis helpline immediately. In the US, you can call 988 (Suicide & Crisis Lifeline) or text HOME to 741741. You are not alone, and help is available right now.";
  }
  if (msg.includes('anxious') || msg.includes('anxiety') || msg.includes('panic')) {
    return "I hear that you are feeling anxious right now. That feeling is real and it makes sense. Try this: take a slow breath in for 4 counts, hold for 4, breathe out for 4. Would you like to talk about what is making you feel this way?";
  }
  if (msg.includes('sad') || msg.includes('crying') || msg.includes('depressed') || msg.includes('depression')) {
    return "I am really sorry you are feeling this way. Sadness can be so heavy to carry. You do not have to carry it alone. Would you like to share more about what has been happening?";
  }
  if (msg.includes('stress') || msg.includes('overwhelm') || msg.includes('too much')) {
    return "It sounds like you have a lot on your plate right now. That is completely understandable. Let us take this one step at a time. What feels most overwhelming right now?";
  }
  if (msg.includes('angry') || msg.includes('frustrated') || msg.includes('furious')) {
    return "Anger is a valid emotion and it is okay to feel it. Sometimes anger is telling us something important. Would you like to talk about what triggered this feeling?";
  }
  if (msg.includes('happy') || msg.includes('great') || msg.includes('wonderful') || msg.includes('amazing')) {
    return "That is wonderful to hear! It means a lot that you are sharing this positive moment. What made today feel so good?";
  }
  if (msg.includes('sleep') || msg.includes('insomnia') || msg.includes('tired')) {
    return "Sleep difficulties can really affect how we feel emotionally. You are not alone in this. Have you noticed any patterns in what keeps you awake? Sometimes talking through worries can help quiet the mind.";
  }
  if (msg.includes('lonely') || msg.includes('alone') || msg.includes('nobody')) {
    return "Feeling lonely can be one of the most painful experiences. I want you to know that I am here with you right now. Would you like to talk about what is making you feel disconnected?";
  }
  const defaults = [
    "Thank you for sharing that with me. I am here to listen without judgment. Can you tell me more about how you are feeling?",
    "I hear you, and I want you to know that your feelings are completely valid. What has been on your mind lately?",
    "It takes courage to talk about how we feel. I am glad you are here. What would feel most helpful to talk about today?",
    "I am listening carefully. You are not alone in this journey. Would you like to explore these feelings together?"
  ];
  return defaults[Math.floor(Math.random() * defaults.length)];
}

module.exports = router;
