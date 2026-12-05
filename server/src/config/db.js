
import mysql from 'mysql2/promise'

const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'sourav_portfolio',

  ssl:
    process.env.TIDB_ENABLE_SSL === 'true'
      ? { minVersion: 'TLSv1.2' }
      : undefined,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export async function testDatabaseConnection() {
  let connection

  try {
    connection = await db.getConnection()
    await connection.ping()

    console.log('✅ MySQL Database Connected Successfully!')
    return true
  } catch (error) {
    console.error('❌ MySQL Connection Failed:', error.message)
    return false
  } finally {
    connection?.release()
  }
}

export default db
