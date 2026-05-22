const mongoose = require('mongoose');

const connectDB = async () => {
  const maxRetries = 5;
  for (let i = 1; i <= maxRetries; i++) {
    try {
      const conn = await mongoose.connect(process.env.MONGODB_URI, {
        dbName: 'court-management',
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (error) {
      console.error(`MongoDB Connection Attempt ${i}/${maxRetries} failed: ${error.message}`);
      if (i < maxRetries) {
        console.log(`Retrying in 5 seconds...`);
        await new Promise((r) => setTimeout(r, 5000));
      } else {
        console.error('All connection attempts failed. Server will run without DB.');
        console.error('Please whitelist your IP in MongoDB Atlas: https://www.mongodb.com/docs/atlas/security-whitelist/');
      }
    }
  }
};

module.exports = connectDB;
