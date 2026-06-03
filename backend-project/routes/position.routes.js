import express from "express";
import { createPosition, getAllPositions } from "../controllers/position.js";
import { isAuthenticated, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.post("/add", isAuthenticated, isAdmin, createPosition);
router.get("/all", isAuthenticated, getAllPositions);

export default router;
