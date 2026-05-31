const mongoose = require('mongoose');

const connectDatabase = async () => {
  try {
    // Force strict structure settings on Mongoose queries
    mongoose.set('strictQuery', true);
    
    const baseConnection = await mongoose.connect(process.env.MONGO_URI);
    console.log(`\x1b[32m✔ MongoDB Engine Synchronized: ${baseConnection.connection.host}\x1b[0m`);
  } catch (error) {
    console.error(`\x1b[31m❌ DB Pipeline Connection Anomaly: ${error.message}\x1b[0m`);
    process.exit(1); // Kill process thread instantly
  }
};

module.exports = connectDatabase;