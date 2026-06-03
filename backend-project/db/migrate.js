import fs from 'fs'
import mysql from 'mysql2/promise'
import bcrypt from 'bcrypt'

const conn = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  multipleStatements: true,
})

const sql = fs.readFileSync('./db/database.sql', 'utf8')
await conn.query(sql)

const adminPassword = await bcrypt.hash('pass12345', 10)
await conn.query(
  'INSERT IGNORE INTO users(username, password, role) VALUES (?, ?, ?)',
  ['admin', adminPassword, 'admin'],
)

await conn.query(
  'INSERT IGNORE INTO positions(posname, requiredqualification) VALUES (?, ?), (?, ?), (?, ?)',
  [
    'HR Specialist',
    'Bachelor degree in Human Resources or related field',
    'Payroll Manager',
    'Certification in payroll and accounting experience',
    'Recruitment Lead',
    'Strong experience sourcing talent and interviewing candidates',
  ],
)

await conn.query(
  'INSERT IGNORE INTO departments(departname) VALUES (?), (?), (?)',
  ['Human Resources', 'Finance', 'Operations'],
)

console.log('Database migrated successfully')
await conn.end()