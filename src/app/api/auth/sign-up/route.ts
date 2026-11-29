import bcrypt from 'bcryptjs'
import { dbConnect } from '@/lib/db'
import User from '@/models/user_models/user.model'
import { createResponse, StatusCode } from '@/lib/createResponse'
import { sendVerification } from '@/helpers/sendVerificationEmail'
import { registerInputValidations } from '@/schemas/auth.schema'

export async function POST(request: Request) {
  //Connect the DB.
  await dbConnect()

  try {
    //Destructure the Data
    const data = await request.json()

    //Validate the Data
    const { username, email, password } = registerInputValidations.parse(data)

    if (!username || !email || !password) {
      return createResponse(
        {
          success: false,
          message: 'missing fields',
        },
        StatusCode.UNAUTHORIZED
      )
    }

    //Check if User already exist or not
    const existingUserVerifiedByUsername = await User.findOne({
      username,
      isVerified: true,
    })

    if (existingUserVerifiedByUsername) {
      return createResponse(
        {
          success: false,
          message: 'Username is already taken',
        },
        StatusCode.BAD_REQUEST
      )
    }

    const existingUserByEmail = await User.findOne({ email })

    const verifyCode = Math.floor(10000 + Math.random() * 90000).toString()

    if (existingUserByEmail) {
      if (existingUserByEmail.isVerified) {
        return createResponse(
          {
            success: false,
            message: 'User is verified',
          },
          StatusCode.FORBIDDEN
        )
      } else {
        const hashedPassword = await bcrypt.hash(password, 10)

        const updatedUserDetails = await User.findOneAndUpdate(
          { email },
          {
            username,
            password: hashedPassword,
            provider: "credentials",
            verifyCode,
            verifyExpiry: new Date(Date.now() + 3600000),
          },
          { new: true, runValidators: true }
        )

        if (!updatedUserDetails)
          return createResponse(
            {
              success: false,
              message: 'User not updated',
            },
            StatusCode.CONFLICT
          )

        //send email
        const emailResponce = await sendVerification(email, username, verifyCode)

        if (!emailResponce.success) {
          return createResponse(
            {
              success: false,
              message: `User has been created, But we are not able to send the email to you: ${emailResponce.message}`,
            },
            StatusCode.OK
          )
        }

        return createResponse(
          {
            success: true,
            message: 'Verify Code sent! Please Verify',
          },
          StatusCode.OK
        )
      }
    } else {
      const hashedPassword = await bcrypt.hash(password, 10)

      const expiryDate = new Date()
      expiryDate.setHours(expiryDate.getHours() + 1)

      const createdUser = await User.create({
        username,
        email,
        password: hashedPassword,
        provider: "credentials",
        verifyCode,
        verifyExpiry: expiryDate,
        isVerified: false,
      })

      const emailResponce = await sendVerification(email, username, verifyCode)

      if (!createdUser) {
        return createResponse(
          {
            success: false,
            message: "User not created",
          },
          StatusCode.CONFLICT
        )
      }

      if (!emailResponce.success) {
        return createResponse(
          {
            success: false,
            message: `User has been created, But we are not able to send the email to you: ${emailResponce.message}`,
          },
          StatusCode.OK
        )
      }

      return createResponse(
        {
          success: true,
          message: 'Verify Code sent! Please Verify',
        },
        StatusCode.OK
      )
    }
  } catch (error) {
    console.log('Error registering user', error)
    return createResponse(
      {
        success: false,
        message: 'Error while registering user',
      },
      StatusCode.INTERNAL_ERROR
    )
  }
}