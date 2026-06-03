import express from "express";
import { createDepartment, getAllDepartments } from "../controllers/department.js";
import { isAuthenticated, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.post("/add", isAuthenticated, isAdmin, createDepartment);
router.get("/all", isAuthenticated, getAllDepartments);

export default router;
