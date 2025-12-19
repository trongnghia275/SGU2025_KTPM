import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/mongodb.js";

// 🔥 QUAN TRỌNG NHẤT
dotenv.config({ path: ".env.test" });

// DEBUG để chắc chắn
console.log("TEST ENV:", process.env.NODE_ENV);
console.log("TEST DB:", process.env.MONGODB_URI_TEST);

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});
