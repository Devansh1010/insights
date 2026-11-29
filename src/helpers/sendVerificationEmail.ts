import { resend } from '@/lib/resend'
import verificationEmail from '@/../emails/verificationEmails'

export async function sendVerification(email: string, username: string, verifyCode: string) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'Verification Code || Insights',
      react: verificationEmail({ username, otp: verifyCode }),
    })

    if (data) {
      return {
        success: true,
        message: 'Email sent successfully',
      }
    } else {
      return {
        success: false,
        message: 'Email sent successfully',
        error: error
      }
    }
  } catch (emailError) {
    console.log('Error sending Email', emailError)
    return {
      success: false,
      message: 'Error Sending Email',
    }
  }
}