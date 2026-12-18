import express from "express";
import { createBlog } from "../controllers/blogController.js";
import { isAuthenticated, isAdmin } from "../middleware/authUser.js";
const router = express.Router();
router.post("/create", isAuthenticated, isAdmin("admin"), createBlog);

export default router;
