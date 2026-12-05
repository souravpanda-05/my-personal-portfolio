
import db from '../config/db.js'
import { contactSchema } from '../validators/contactValidator.js'

export async function submitContactMessage(req, res) {
  try {
    // Validate incoming request data
    const validation = contactSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: 'Please check your input.',
        errors: validation.error.issues.map((issue) => ({
          field: issue.path[0],
          message: issue.message,
        })),
      })
    }

    // Use validated and trimmed data
    const { name, email, message } = validation.data

    // Save message to MySQL
    const [result] = await db.execute(
      `INSERT INTO contact_messages (name, email, message)
       VALUES (?, ?, ?)`,
      [name, email.toLowerCase(), message]
    )

    return res.status(201).json({
      success: true,
      message: 'Your message has been submitted successfully!',
      messageId: result.insertId,
    })
  } catch (error) {
    console.error('Contact submission error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to submit your message. Please try again.',
    })
  }
}

