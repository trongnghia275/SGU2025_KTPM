// backend/server.js
import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";

const PORT = process.env.PORT || 4000;

// ❗ QUAN TRỌNG
if (process.env.NODE_ENV !== "test") {
  connectDB();
  connectCloudinary();

  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
}
