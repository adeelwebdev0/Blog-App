import express from "express";
import {
  registeration,
  login,
  logout,
} from "../controllers/userControlller.js";
const router = express.Router();
router.post("/Register", registeration);
router.post("/Login", login);
router.get("/Logout", logout);

export default router;
