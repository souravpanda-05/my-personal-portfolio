
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'

import healthRoutes from './routes/healthRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import { errorHandler } from './middlewares/errorHandler.js'

const app = express()

// Security Headers
app.use(helmet())

// CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
)

// Request Body Limit
app.use(express.json({ limit: '10kb' }))

// Contact API Rate Limiter
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again after 15 minutes.',
  },
})

// API Routes
app.use('/api', healthRoutes)
app.use('/api/contact', contactLimiter, contactRoutes)

// Root Route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Sourav Portfolio Backend API',
  })
})

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
  })
})

// Global Error Handler
app.use(errorHandler)

export default app

