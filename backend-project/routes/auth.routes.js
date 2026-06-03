import express from "express";
import {
  login,
  logout,
  me,
  recoverPassword,
  register,
} from "../controllers/auth.js";
import { isAuthenticated, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", isAuthenticated, isAdmin, register);
router.post("/login", login);
router.post("/recover-password", recoverPassword);
router.get("/me", isAuthenticated, me);
router.post("/logout", logout);

export default router;
