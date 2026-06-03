import { pool } from "../db/db.js";
import { validateRequiredString } from "../utils/validation.js";

export const createDepartment = async (req, res) => {
  const { departname } = req.body;

  const nameError = validateRequiredString(departname, "Department name");
  if (nameError) return res.status(400).json({ message: nameError });

  try {
    const [existing] = await pool.query(
      "SELECT depart_id FROM departments WHERE departname = ?",
      [departname.trim()],
    );
    if (existing.length > 0) {
      return res
        .status(409)
        .json({ message: "A department with that name already exists" });
    }

    const [result] = await pool.query(
      "INSERT INTO departments(departname) VALUES (?)",
      [departname.trim()],
    );

    return res.status(201).json({
      message: "Department created successfully",
      department: { depart_id: result.insertId, departname: departname.trim() },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to create department" });
  }
};

export const getAllDepartments = async (req, res) => {
  try {
    const [departments] = await pool.query(
      "SELECT depart_id, departname, manager_user_id FROM departments ORDER BY departname",
    );

    return res.status(200).json({ departments });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to load departments" });
  }
};
