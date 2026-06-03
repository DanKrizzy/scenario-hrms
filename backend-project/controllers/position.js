import { pool } from "../db/db.js";
import { validateRequiredString } from "../utils/validation.js";

export const createPosition = async (req, res) => {
  const { posname, requiredqualification } = req.body;

  const posnameError = validateRequiredString(posname, "Position name");
  if (posnameError) return res.status(400).json({ message: posnameError });

  const qualificationError = validateRequiredString(
    requiredqualification,
    "Required qualification",
  );
  if (qualificationError)
    return res.status(400).json({ message: qualificationError });

  try {
    const [existing] = await pool.query(
      "SELECT pos_id FROM positions WHERE posname = ?",
      [posname.trim()],
    );
    if (existing.length > 0) {
      return res
        .status(409)
        .json({ message: "A position with that name already exists" });
    }

    const [result] = await pool.query(
      "INSERT INTO positions(posname, requiredqualification) VALUES (?, ?)",
      [posname.trim(), requiredqualification.trim()],
    );

    return res.status(201).json({
      message: "Position created successfully",
      position: { pos_id: result.insertId, posname: posname.trim(), requiredqualification: requiredqualification.trim() },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to create position" });
  }
};

export const getAllPositions = async (req, res) => {
  try {
    const [positions] = await pool.query(
      "SELECT pos_id, posname, requiredqualification FROM positions ORDER BY posname",
    );

    return res.status(200).json({ positions });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to load positions" });
  }
};
