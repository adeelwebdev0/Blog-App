import express from "express";
import {
  registeration,
  login,
  logout,
} from "../controllers/userControlller.js";
import { isAuthenticated } from "../middleware/authUser.js";
const router = express.Router();
router.post("/Register", registeration);
router.post("/Login", login);
router.get("/Logout", isAuthenticated, logout);

export default router;
