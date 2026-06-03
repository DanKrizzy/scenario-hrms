import { pool } from "../db/db.js";

export const getSummaryReport = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT e.emp_id,
              e.empfirstname,
              e.emplastname,
              e.empemail,
              e.emptelephone,
              e.emphiredate,
              d.departname,
              p.posname
       FROM employees e
       JOIN departments d ON e.depart_id = d.depart_id
       JOIN positions p ON e.pos_id = p.pos_id
       WHERE e.empstatus = 'on leave'
       ORDER BY d.departname, e.empfirstname, e.emplastname`,
    );

    const [countRows] = await pool.query(
      "SELECT COUNT(*) AS totalOnLeave FROM employees WHERE empstatus = 'on leave'",
    );

    return res.status(200).json({
      report: rows,
      totalOnLeave: countRows[0]?.totalOnLeave || 0,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to load leave report" });
  }
};
