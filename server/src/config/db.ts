import mongoose from 'mongoose';
import dotenv from 'dotenv';


export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("MONGO_URI nije definisan u .env fajlu!");
    }
    
    const conn = await mongoose.connect(uri);
    console.log(` MongoDB Povezan: ${conn.connection.host}`);
  } catch (error) {
    console.error(` Greška: ${error}`);
    process.exit(1);
  }
};