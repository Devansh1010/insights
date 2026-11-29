import { z } from 'zod'

export const verifySchema = z.object({
  username: z.string(),
  verifyCode: z.string().min(6, { message: 'minimum 6 digits required in the code' }),
})