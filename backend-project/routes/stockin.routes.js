import express from "express";
import {
  createStockin,
  getAllStockins,
  getAvailableStockins,
} from "../controllers/stockin.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.post("/add", isAuthenticated, createStockin);
router.get("/all", isAuthenticated, getAllStockins);
router.get("/available", isAuthenticated, getAvailableStockins);

export default router;
