import express from "express";
import { registeration } from "../controllers/userControlller.js";
const router = express.Router();
router.post("/Register", registeration);

export default router;
