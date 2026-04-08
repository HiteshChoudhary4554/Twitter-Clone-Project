import { mongoose } from 'mongoose';
import { DB_NAME } from '../constants.js';

async function connectDB() {
  try {
    
    const db = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
    console.log(`mongoDB connection host :- ${db.connection.host}`);
  } catch (error) {
    throw error;
  }
}

export { connectDB };
