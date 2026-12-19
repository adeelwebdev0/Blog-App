import express from "express";
import {
  registeration,
  login,
  logout,
  getMyProfile,
  getAdmins,
} from "../controllers/userControlller.js";
import { isAuthenticated } from "../middleware/authUser.js";
import { getParsedType } from "zod/v3";
const router = express.Router();
router.post("/Register", registeration);
router.post("/Login", login);
router.get("/Logout", isAuthenticated, logout);
router.get("/my-profile", isAuthenticated, getMyProfile);
router.get("/admins", getAdmins);

export default router;
