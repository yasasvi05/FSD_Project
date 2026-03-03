// ============================================================
// config/database.js
// Experiment 5: MongoDB Connection & Basic Commands
// ============================================================

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vyana', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);

    // Log collections on connect
    conn.connection.db.listCollections().toArray((err, collections) => {
      if (!err) {
        console.log('📁 Collections:', collections.map(c => c.name).join(', ') || 'None yet');
      }
    });

  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
