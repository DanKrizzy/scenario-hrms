import bcrypt from "bcrypt";
import { pool } from "../db/db.js";
import {
  validateDate,
  validateEmail,
  validateGender,
  validateNonNegativeNumber,
  validatePassword,
  validatePositiveNumber,
  validateRequiredString,
  validateStatus,
  validateUsername,
} from "../utils/validation.js";

const buildEmployeeRecord = (body) => ({
  empfirstname: body.empfirstname?.trim(),
  emplastname: body.emplastname?.trim(),
  empgender: body.empgender,
  empdateofbirth: body.empdateofbirth,
  emptelephone: body.emptelephone?.trim(),
  empemail: body.empemail?.trim(),
  empstatus: body.empstatus,
  emphiredate: body.emphiredate,
  username: body.username?.trim(),
  password: body.password,
  pos_id: Number(body.pos_id),
  depart_id: Number(body.depart_id),
});

export const createEmployee = async (req, res) => {
  const employee = buildEmployeeRecord(req.body);

  const errors = {
    empfirstname: validateRequiredString(employee.empfirstname, "First name"),
    emplastname: validateRequiredString(employee.emplastname, "Last name"),
    empgender: validateGender(employee.empgender),
    empdateofbirth: validateDate(employee.empdateofbirth, "Date of birth"),
    emptelephone: validateRequiredString(employee.emptelephone, "Telephone"),
    empemail: validateEmail(employee.empemail),
    empstatus: validateStatus(employee.empstatus),
    emphiredate: validateDate(employee.emphiredate, "Hire date"),
    pos_id: validatePositiveNumber(employee.pos_id, "Position"),
    depart_id: validatePositiveNumber(employee.depart_id, "Department"),
  };

  const firstError = Object.values(errors).find(Boolean);
  if (firstError) {
    return res.status(400).json({ message: firstError });
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [positionRows] = await connection.query(
      "SELECT pos_id FROM positions WHERE pos_id = ?",
      [employee.pos_id],
    );
    if (positionRows.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Selected position does not exist" });
    }

    const [departmentRows] = await connection.query(
      "SELECT depart_id FROM departments WHERE depart_id = ?",
      [employee.depart_id],
    );
    if (departmentRows.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Selected department does not exist" });
    }

    const baseUsername = employee.empfirstname
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    let usernameCandidate = baseUsername || "employee";
    let suffix = 1;

    const [existingUsers] = await connection.query(
      "SELECT username FROM users WHERE username LIKE ?",
      [`${usernameCandidate}%`],
    );
    const existingUsernames = new Set(existingUsers.map((row) => row.username));

    while (existingUsernames.has(usernameCandidate)) {
      suffix += 1;
      usernameCandidate = `${baseUsername}${suffix}`;
    }

    const [existingEmail] = await connection.query(
      "SELECT emp_id FROM employees WHERE empemail = ?",
      [employee.empemail],
    );
    if (existingEmail.length > 0) {
      await connection.rollback();
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash("pass12345@A", 10);
    const [userResult] = await connection.query(
      "INSERT INTO users(username, password, role) VALUES (?, ?, 'employee')",
      [usernameCandidate, hashedPassword],
    );

    await connection.query(
      `INSERT INTO employees(
        empfirstname,
        emplastname,
        empgender,
        empdateofbirth,
        emptelephone,
        empemail,
        empstatus,
        emphiredate,
        user_id,
        pos_id,
        depart_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        employee.empfirstname,
        employee.emplastname,
        employee.empgender,
        employee.empdateofbirth,
        employee.emptelephone,
        employee.empemail,
        employee.empstatus,
        employee.emphiredate,
        userResult.insertId,
        employee.pos_id,
        employee.depart_id,
      ],
    );

    await connection.commit();
    return res.status(201).json({ message: "Employee created successfully" });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    return res.status(500).json({ message: "Unable to create employee" });
  } finally {
    connection.release();
  }
};

export const getAllEmployees = async (req, res) => {
  try {
    const [employees] = await pool.query(
      `SELECT
        e.emp_id,
        e.empfirstname,
        e.emplastname,
        e.empgender,
        e.empdateofbirth,
        e.emptelephone,
        e.empemail,
        e.empstatus,
        e.emphiredate,
        e.user_id,
        u.username,
        e.pos_id,
        p.posname,
        e.depart_id,
        d.departname
      FROM employees e
      JOIN users u ON e.user_id = u.user_id
      JOIN positions p ON e.pos_id = p.pos_id
      JOIN departments d ON e.depart_id = d.depart_id
      ORDER BY e.emplastname, e.empfirstname`,
    );

    return res.status(200).json({ employees });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to load employees" });
  }
};

export const getCurrentEmployee = async (req, res) => {
  try {
    const userId = req.session.uid;
    const [employees] = await pool.query(
      `SELECT
        e.emp_id,
        e.empfirstname,
        e.emplastname,
        e.empgender,
        e.empdateofbirth,
        e.emptelephone,
        e.empemail,
        e.empstatus,
        e.emphiredate,
        e.user_id,
        u.username,
        e.pos_id,
        p.posname,
        e.depart_id,
        d.departname
      FROM employees e
      JOIN users u ON e.user_id = u.user_id
      JOIN positions p ON e.pos_id = p.pos_id
      JOIN departments d ON e.depart_id = d.depart_id
      WHERE e.user_id = ?`,
      [userId],
    );

    if (employees.length === 0) {
      return res.status(404).json({ message: "Employee profile not found" });
    }

    return res.status(200).json({ employee: employees[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to load employee profile" });
  }
};

export const updateEmployee = async (req, res) => {
  const { empId } = req.params;
  const employee = buildEmployeeRecord(req.body);

  const errors = {
    empfirstname: validateRequiredString(employee.empfirstname, "First name"),
    emplastname: validateRequiredString(employee.emplastname, "Last name"),
    empgender: validateGender(employee.empgender),
    empdateofbirth: validateDate(employee.empdateofbirth, "Date of birth"),
    emptelephone: validateRequiredString(employee.emptelephone, "Telephone"),
    empemail: validateEmail(employee.empemail),
    empstatus: validateStatus(employee.empstatus),
    emphiredate: validateDate(employee.emphiredate, "Hire date"),
    pos_id: validatePositiveNumber(employee.pos_id, "Position"),
    depart_id: validatePositiveNumber(employee.depart_id, "Department"),
  };

  const firstError = Object.values(errors).find(Boolean);
  if (firstError) {
    return res.status(400).json({ message: firstError });
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [employeeRows] = await connection.query(
      "SELECT emp_id, user_id FROM employees WHERE emp_id = ?",
      [empId],
    );
    if (employeeRows.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: "Employee not found" });
    }

    const [emailRows] = await connection.query(
      "SELECT emp_id FROM employees WHERE empemail = ? AND emp_id <> ?",
      [employee.empemail, empId],
    );
    if (emailRows.length > 0) {
      await connection.rollback();
      return res.status(409).json({ message: "Email already exists" });
    }

    await connection.query(
      `UPDATE employees SET
        empfirstname = ?,
        emplastname = ?,
        empgender = ?,
        empdateofbirth = ?,
        emptelephone = ?,
        empemail = ?,
        empstatus = ?,
        emphiredate = ?,
        pos_id = ?,
        depart_id = ?
      WHERE emp_id = ?`,
      [
        employee.empfirstname,
        employee.emplastname,
        employee.empgender,
        employee.empdateofbirth,
        employee.emptelephone,
        employee.empemail,
        employee.empstatus,
        employee.emphiredate,
        employee.pos_id,
        employee.depart_id,
        empId,
      ],
    );

    await connection.commit();
    return res.status(200).json({ message: "Employee updated successfully" });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    return res.status(500).json({ message: "Unable to update employee" });
  } finally {
    connection.release();
  }
};

export const deleteEmployee = async (req, res) => {
  const { empId } = req.params;
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();
    const [employees] = await connection.query(
      "SELECT user_id FROM employees WHERE emp_id = ?",
      [empId],
    );
    if (employees.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: "Employee not found" });
    }

    const userId = employees[0].user_id;
    await connection.query("DELETE FROM users WHERE user_id = ?", [userId]);
    await connection.commit();

    return res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    return res.status(500).json({ message: "Unable to delete employee" });
  } finally {
    connection.release();
  }
};
