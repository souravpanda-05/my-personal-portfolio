
import { z } from 'zod'

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must contain at least 2 characters.')
    .max(100, 'Name cannot exceed 100 characters.'),

  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(255, 'Email cannot exceed 255 characters.'),

  message: z
    .string()
    .trim()
    .min(10, 'Message must contain at least 10 characters.')
    .max(5000, 'Message cannot exceed 5000 characters.'),
})
