import { NextRequest, NextResponse } from "next/server";
import { getUserFromSession } from "@/lib/auth";
import { z } from "zod";
import nodemailer from "nodemailer";
import { env } from "@/lib/env"; // Make sure SUPPORT_EMAIL is added here

const feedbackSchema = z.object({
  type: z.enum(["general", "bug", "feature", "improvement", "other"]),
  subject: z.string().min(1).max(200),
  message: z.string().min(1).max(2000),
  priority: z.enum(["low", "medium", "high", "urgent"]),
});

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = feedbackSchema.parse(body);

    // Setup Transporter
    const transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT),
      secure: Number(env.SMTP_PORT) === 465, // Use true for 465, false for 587
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });

    const emailSubject = `[${validatedData.priority.toUpperCase()}] ${validatedData.type.toUpperCase()}: ${validatedData.subject}`;

    // HTML Body for better readability
    const htmlBody = `
      <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
        <h2>New Feedback from ${user.username}</h2>
        <p><strong>User ID:</strong> ${user.id}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <hr />
        <p><strong>Type:</strong> ${validatedData.type}</p>
        <p><strong>Priority:</strong> ${validatedData.priority}</p>
        <p><strong>Subject:</strong> ${validatedData.subject}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #f4f4f4; padding: 15px; border-radius: 5px;">
          ${validatedData.message.replace(/\n/g, '<br>')}
        </div>
        <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Being Fitness Support" <${env.SMTP_USER}>`,
      to: env.SUPPORT_EMAIL || env.SMTP_USER, // Fallback to sender if support email not set
      subject: emailSubject,
      text: validatedData.message, // Plain text fallback
      html: htmlBody,
    });

    return NextResponse.json({
      message: "Feedback submitted successfully",
      feedbackId: `fb-${Math.random().toString(36).substr(2, 9)}`,
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.issues }, { status: 400 });
    }
    console.error("Feedback API error:", error);
    return NextResponse.json({ error: "Failed to send feedback" }, { status: 500 });
  }
}