import mongoose from "mongoose";

const connectDB = async () => {
  const uri =
    process.env.NODE_ENV === "test"
      ? process.env.MONGODB_URI_TEST
      : process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      `MongoDB URI is missing for NODE_ENV=${process.env.NODE_ENV}`
    );
  }

  await mongoose.connect(uri);
  console.log(
    "DB Connected:",
    process.env.NODE_ENV === "test" ? "TEST" : "PROD"
  );
  console.log("🔗 Connecting to:", uri);
};

export default connectDB;
