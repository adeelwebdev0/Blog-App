import express from "express";
import { registeration, login } from "../controllers/userControlller.js";
const router = express.Router();
router.post("/Register", registeration);
router.get("/Login", login);

export default router;
