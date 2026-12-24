import express from "express";
import connectDB from "./configs/db.js";
import dotenv from "dotenv";
import fileUpload from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
import userRoutes from "./routes/user.routes.js";
import blogRoutes from "./routes/blog.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import os from "os";
dotenv.config({ path: "./backend/.env" });

const app = express();
connectDB();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_URL?.trim(),
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: os.tmpdir(),
  }),
);
// routing
app.use("/api/users", userRoutes);
app.use("/api/blog", blogRoutes);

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
