const mongoose = require('mongoose');
const config = require('./env');

const connectDB = async (mongoUri = config.mongoUri) => {
  try {
    if (!mongoUri) {
      throw new Error('Database connection URI is not defined');
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;