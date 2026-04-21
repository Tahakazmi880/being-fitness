import nodemailer from "nodemailer";
import { env } from "@/lib/env";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: false,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export async function sendPasswordResetEmail({
  to,
  name,
  resetLink,
}: {
  to: string;
  name: string;
  resetLink: string;
}) {
  await transporter.sendMail({
    from: `"Being Fitness" <${env.SMTP_USER}>`,
    to,
    subject: "Reset your Being Fitness password",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#1f2937">
        <h2 style="margin:0 0 12px">Reset your password</h2>
        <p style="margin:0 0 16px">Hi ${name}, we received a request to reset your Being Fitness password.</p>
        <p style="margin:0 0 20px">
          <a href="${resetLink}" style="display:inline-block;background:#ef4444;color:#fff;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:700">
            Reset Password
          </a>
        </p>
        <p style="margin:0 0 10px;font-size:14px;color:#6b7280">If you did not request this, you can safely ignore this email.</p>
        <p style="margin:0;font-size:14px;color:#6b7280">This link expires in 1 hour.</p>
      </div>
    `,
  });
}
