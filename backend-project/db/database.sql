CREATE DATABASE IF NOT EXISTS hrms;
USE hrms;

CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'employee') NOT NULL DEFAULT 'employee',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS positions (
  pos_id INT AUTO_INCREMENT PRIMARY KEY,
  posname VARCHAR(255) NOT NULL UNIQUE,
  requiredqualification VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS departments (
  depart_id INT AUTO_INCREMENT PRIMARY KEY,
  departname VARCHAR(255) NOT NULL UNIQUE,
  manager_user_id INT DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (manager_user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS employees (
  emp_id INT AUTO_INCREMENT PRIMARY KEY,
  empfirstname VARCHAR(255) NOT NULL,
  emplastname VARCHAR(255) NOT NULL,
  empgender VARCHAR(50) NOT NULL,
  empdateofbirth DATE NOT NULL,
  emptelephone VARCHAR(50) NOT NULL,
  empemail VARCHAR(255) NOT NULL UNIQUE,
  empstatus ENUM('on leave', 'left', 'blacklisted', 'deceased', 'on mission') NOT NULL DEFAULT 'on mission',
  emphiredate DATE NOT NULL,
  user_id INT NOT NULL,
  pos_id INT NOT NULL,
  depart_id INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (pos_id) REFERENCES positions(pos_id) ON DELETE RESTRICT,
  FOREIGN KEY (depart_id) REFERENCES departments(depart_id) ON DELETE RESTRICT
);
