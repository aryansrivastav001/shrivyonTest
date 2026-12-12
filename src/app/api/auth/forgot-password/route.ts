import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import UserModel from "@/model/user.model";
// @ts-ignore
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";

// Configure nodemailer transporter using environment variables or fallback to a standard config
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { action, email, otp, newPassword } = body;

    // Action 1: Send OTP
    if (action === "send-otp") {
      if (!email) {
        return NextResponse.json({ message: "Email is required" }, { status: 400 });
      }

      const user = await UserModel.findOne({ email });
      if (!user) {
        return NextResponse.json({ message: "No account found with this email" }, { status: 404 });
      }

      // Generate a 6-digit OTP
      const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // Expires in 10 minutes

      user.resetPasswordOtp = otpCode;
      user.resetPasswordOtpExpires = otpExpires;
      await user.save();

      // Send email (if email user/pass are not set, you can check or log it for debugging)
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        await transporter.sendMail({
          from: `"Support" <${process.env.EMAIL_USER}>`,
          to: email,
          subject: "Password Reset OTP",
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
              <div style="max-width: 500px; margin: auto; background: white; padding: 20px; border-radius: 8px;">
                <h2 style="color: #333;">Password Reset Request</h2>
                <p>You requested to reset your password. Use the OTP code below to proceed:</p>
                <div style="font-size: 24px; font-weight: bold; color: #4f46e5; margin: 20px 0; text-align: center; letter-spacing: 4px;">
                  ${otpCode}
                </div>
                <p style="font-size: 12px; color: #666;">This code is valid for 10 minutes. If you didn't request this, please ignore this email.</p>
              </div>
            </div>
          `,
        });
      } else {
        // Fallback for development if nodemailer isn't configured yet
        console.log(`[DEV MODE] Password Reset OTP for ${email}: ${otpCode}`);
      }

      return NextResponse.json({ message: "OTP sent successfully to your email" }, { status: 200 });
    }

    // Action 2: Verify OTP
    if (action === "verify-otp") {
      if (!email || !otp) {
        return NextResponse.json({ message: "Email and OTP are required" }, { status: 400 });
      }

      const user = await UserModel.findOne({ email });
      if (!user || !user.resetPasswordOtp || !user.resetPasswordOtpExpires) {
        return NextResponse.json({ message: "Invalid request or OTP expired" }, { status: 400 });
      }

      if (user.resetPasswordOtp !== otp) {
        return NextResponse.json({ message: "Invalid OTP code" }, { status: 400 });
      }

      if (user.resetPasswordOtpExpires < new Date()) {
        return NextResponse.json({ message: "OTP has expired" }, { status: 400 });
      }

      return NextResponse.json({ message: "OTP verified successfully" }, { status: 200 });
    }

    // Action 3: Reset Password
    if (action === "reset-password") {
      if (!email || !otp || !newPassword) {
        return NextResponse.json({ message: "All fields are required" }, { status: 400 });
      }

      if (newPassword.length < 6) {
        return NextResponse.json({ message: "Password must be at least 6 characters" }, { status: 400 });
      }

      const user = await UserModel.findOne({ email });
      if (!user || !user.resetPasswordOtp || !user.resetPasswordOtpExpires) {
        return NextResponse.json({ message: "Invalid request or OTP expired" }, { status: 400 });
      }

      if (user.resetPasswordOtp !== otp || user.resetPasswordOtpExpires < new Date()) {
        return NextResponse.json({ message: "Invalid or expired OTP" }, { status: 400 });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      user.password = hashedPassword;
      user.resetPasswordOtp = undefined;
      user.resetPasswordOtpExpires = undefined;
      await user.save();

      return NextResponse.json({ message: "Password reset successfully" }, { status: 200 });
    }

    return NextResponse.json({ message: "Invalid action" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ message: `Forgot password error: ${error.message}` }, { status: 500 });
  }
}
