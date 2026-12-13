import express from "express";
import dotenv from "dotenv";
import connectDB from "./configs/db.js";
import userRoutes from "./routes/user.routes.js";
import fileupload from "express-fileupload";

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
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on this Port ${PORT} 🚀`);
});
