import mongoose from "mongoose";

async function connectDB(uri) {
  try {
    await mongoose.connect(uri);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
}

export default connectDB;
