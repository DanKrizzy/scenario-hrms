import express from "express";
import { createSparePart, getAllSpareParts } from "../controllers/sparepart.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.post("/add", isAuthenticated, createSparePart);
router.get("/all", isAuthenticated, getAllSpareParts);

export default router;
