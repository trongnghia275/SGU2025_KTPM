import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import app from "./app.js";

const PORT = process.env.PORT || 4000;

connectDB();
connectCloudinary();

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log("Server started on PORT :", PORT);
  });
}
