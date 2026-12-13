import express from "express";
import dotenv from "dotenv";
import connectDB from "./configs/db.js";
import userRoutes from "./routes/user.routes.js";
import fileUpload from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
dotenv.config();

const app = express();
connectDB();
app.use(express.json());
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  }),
);
// routing
app.use("/api/users", userRoutes);

// Cloudinary configaration
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_SECRET_KEY,
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on this Port ${PORT} 🚀`);
});
