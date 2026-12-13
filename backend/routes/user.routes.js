import express from "express";
import { registeration, login } from "../controllers/userControlller.js";
const router = express.Router();
router.post("/Register", registeration);
router.post("/Login", login);

export default router;
