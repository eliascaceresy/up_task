import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const uri = process.env.DB_URL;
    if (!uri) throw new Error("DB_URI no está definida");

    const db = await mongoose.connect(uri);

    const url = `${db.connection.host}${db.connection.port}`;
    console.log(`MongoDB conectada en: ${url}`);
  } catch (error) {
    console.log(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
};

export default connectDB;
