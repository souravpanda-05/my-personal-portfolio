
import 'dotenv/config'

import app from './src/app.js'
import { testDatabaseConnection } from './src/config/db.js'

const PORT = Number(process.env.PORT) || 5000

async function startServer() {
  try {
    const dbConnected = await testDatabaseConnection()

    if (!dbConnected) {
      console.error('❌ Server startup stopped: Database connection failed.')
      process.exitCode = 1
      return
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('❌ Server startup failed:', error.message)
    process.exitCode = 1
  }
}

startServer()
