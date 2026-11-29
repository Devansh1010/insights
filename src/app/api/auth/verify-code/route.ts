import User from '@/models/user_models/user.model'
import { verifySchema } from '@/lib/schemas/auth/verifySchema'
import { dbConnect } from '@/lib/db'
import { createResponse, StatusCode } from '@/lib/createResponse'


export async function POST(request: Request) {
  await dbConnect()

  try {
    const data = await request.json();

    //Validate Data
    const { username, verifyCode } = verifySchema.parse(data)

    if (!username || !verifyCode) {
      return createResponse(
        {
          success: false,
          message: 'missing fields',
        },
        StatusCode.UNAUTHORIZED
      )
    }

    const user = await User.findOne({ username }).populate('verifyCode verifyExpiry')

    if (!user) {
      return createResponse(
        {
          success: false,
          message: 'Username is not found',
        },
        StatusCode.INTERNAL_ERROR
      )
    }

    const isCodeValid = user.verifyCode === verifyCode

    const isExpriyValid = new Date(user.verifyExpiry) > new Date()

    if (!isCodeValid) {
      return createResponse(
        {
          success: false,
          message: 'Code is not Valid',
        },
        StatusCode.INTERNAL_ERROR
      )
    }

    if (!isExpriyValid) {
      return createResponse(
        {
          success: false,
          message: 'Code is Expired please request for new Code',
        },
        StatusCode.INTERNAL_ERROR
      )
    }

    user.isVerified = true
    user.verifyCode = undefined
    user.verifyExpiry = undefined

    await user.save()

    return createResponse(
      {
        success: true,
        message: 'User Verified Successfully',
      },
      StatusCode.OK
    )
  } catch (error) {
    console.error('Error Checking verify Code', error)
    return createResponse(
      {
        success: false,
        message: 'Error Checking verify Code',
      },
      StatusCode.INTERNAL_ERROR
    )
  }
}