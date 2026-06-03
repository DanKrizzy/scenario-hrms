import mysql from 'mysql2/promise'

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "hrms",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
})

const connectDatabase = async () => {
    try {
        const conn = await pool.getConnection()
        console.log('Database connection established')
        conn.release()
    } catch(error) {
        console.error('Failed to connect to database', error)
    }
}


export { pool, connectDatabase }