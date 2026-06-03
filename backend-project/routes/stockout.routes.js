import express from "express";
import {
  createStockout,
  deleteStockout,
  generateStockoutDailyReport,
  getAllStockouts,
  updateStockout,
} from "../controllers/stockout.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.post("/add", isAuthenticated, createStockout);
router.get("/all", isAuthenticated, getAllStockouts);
router.get("/daily-report", isAuthenticated, generateStockoutDailyReport);
router.delete("/delete-stockout/:stockoutId", isAuthenticated, deleteStockout);
router.put("/update-stockout/:stockoutId", isAuthenticated, updateStockout);

export default router;
