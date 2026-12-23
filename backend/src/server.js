import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT || 5000;

// Connect to the database first, then start listening.
try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
} catch (error) {
  console.error('Could not start the server:', error.message);
  process.exit(1);
}
