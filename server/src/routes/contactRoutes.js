
import express from 'express'
import { submitContactMessage } from '../controllers/contactController.js'

const router = express.Router()

// Submit contact form message
router.post('/', submitContactMessage)

export default router
