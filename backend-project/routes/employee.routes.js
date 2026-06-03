import express from "express";
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  updateEmployee,
  getCurrentEmployee,
} from "../controllers/employee.js";
import { isAuthenticated, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.post("/add", isAuthenticated, isAdmin, createEmployee);
router.get("/all", isAuthenticated, getAllEmployees);
router.get("/me", isAuthenticated, getCurrentEmployee);
router.put("/update/:empId", isAuthenticated, isAdmin, updateEmployee);
router.delete("/delete/:empId", isAuthenticated, isAdmin, deleteEmployee);

export default router;
