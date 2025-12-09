import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { generateOTP, storeOTP, getOTPData } from '@/lib/otp-store';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { email, purpose = 'signup' } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    // Check if OTP was sent recently (rate limiting - 30 seconds)
    const existingData = getOTPData(email, purpose);
    if (existingData && Date.now() - existingData.createdAt < 30000) {
      const waitTime = Math.ceil((30000 - (Date.now() - existingData.createdAt)) / 1000);
      return NextResponse.json(
        { error: `Please wait ${waitTime} seconds before requesting a new OTP.` },
        { status: 429 }
      );
    }

    // Generate and store OTP
    const otp = generateOTP();
    storeOTP(email, purpose, otp);

    // Send email via Resend
    const { data, error } = await resend.emails.send({
      from: process.env.MAIL_FROM || 'onboarding@resend.dev',
      to: email,
      subject: 'Your Verification Code - Academic Verification Portal',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #0066cc;">Verification Code</h2>
          <p>Your OTP for ${purpose === 'signup' ? 'account creation' : purpose === 'login' ? 'login' : 'password reset'} is:</p>
          <div style="background: #f0f0f0; padding: 20px; text-align: center; margin: 20px 0; border-radius: 8px;">
            <h1 style="color: #0066cc; font-size: 32px; margin: 0; letter-spacing: 5px;">${otp}</h1>
          </div>
          <p style="color: #666;">This OTP will expire in <strong>5 minutes</strong>.</p>
          <p style="color: #666;">Maximum attempts: <strong>3</strong></p>
          <p style="color: #999; font-size: 12px; margin-top: 30px;">If you didn't request this code, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">Government Academic Verification Portal</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: 'Failed to send OTP. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully to your email.',
      expiresIn: 300, // 5 minutes in seconds
    });
  } catch (error) {
    console.error('OTP send error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

