import { pool } from "../db/db.js";
import bcrypt from "bcrypt";
import {
  validatePassword,
  validateUsername,
} from "../utils/validation.js";

export const register = async (req, res) => {
  const { username, password } = req.body;

  const usernameError = validateUsername(username);
  if (usernameError) {
    return res.status(400).json({ message: usernameError });
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return res.status(400).json({ message: passwordError });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users(username, password, role) VALUES (?, ?, 'admin')",
      [username.trim(), hashedPassword],
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "Signup failed" });
    }

    return res.status(201).json({ message: "Admin account created successfully" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Username already exists" });
    }
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body;

  const usernameError = validateUsername(username);
  if (usernameError) {
    return res.status(400).json({ message: usernameError });
  }

  if (!password) {
    return res.status(400).json({ message: "Password is required" });
  }

  try {
    const [result] = await pool.query("SELECT * FROM users WHERE username = ?", [
      username.trim(),
    ]);

    const user = result[0];

    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const isPasswordMatching = await bcrypt.compare(password, user.password);

    if (!isPasswordMatching) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    req.session.username = user.username;
    req.session.uid = user.user_id;
    req.session.role = user.role;

    return res.status(200).json({
      message: "Logged in successfully",
      user: {
        username: req.session.username,
        uid: req.session.uid,
        role: req.session.role,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const recoverPassword = async (req, res) => {
  const { username, password, confirmPassword } = req.body;

  const usernameError = validateUsername(username);
  if (usernameError) {
    return res.status(400).json({ message: usernameError });
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return res.status(400).json({ message: passwordError });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  try {
    const [users] = await pool.query("SELECT user_id FROM users WHERE username = ?", [
      username.trim(),
    ]);

    if (users.length === 0) {
      return res.status(404).json({ message: "No account found with that username" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "UPDATE users SET password = ? WHERE username = ?",
      [hashedPassword, username.trim()],
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "Password recovery failed" });
    }

    return res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const me = async (req, res) => {
  try {
    if (!req.session.uid) {
      return res.status(401).json({ message: "Please login" });
    }

    return res.status(200).json({
      user: {
        username: req.session.username,
        uid: req.session.uid,
        role: req.session.role,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = (req, res) => {
  try {
    req.session.destroy((error) => {
      if (error) {
        return res.status(401).json({ message: "Logout failed" });
      }

      res.clearCookie("connect.sid");
      return res.status(200).json({ message: "Logged out successfully" });
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
