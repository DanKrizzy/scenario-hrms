import express from "express";
import { getSummaryReport } from "../controllers/reports.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.get("/summary", isAuthenticated, getSummaryReport);

export default router;
