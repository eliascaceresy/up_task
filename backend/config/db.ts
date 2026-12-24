import mongoose from "mongoose";
import dotenv from "dotenv";
import colors from "colors";

dotenv.config();

const connectDB = async () => {
  try {
    const uri = process.env.DB_URL;
    if (!uri) throw new Error("DB_URL no está definida");

    const db = await mongoose.connect(uri);

    const url = `${db.connection.host}${db.connection.port}`;
    console.log(colors.yellow(`MongoDB conectada en: ${url}`));
  } catch (error) {
    console.log(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
};

export default connectDB;
