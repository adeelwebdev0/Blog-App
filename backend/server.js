import express from "express";
import dotenv from "dotenv";
import connectDB from "./configs/db.js";
import userRoutes from "./routes/user.routes.js";
dotenv.config();

const app = express();
connectDB();
app.use(express.json());
// routing
app.use("/api/users", userRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on this Port ${PORT} 🚀`);
});
