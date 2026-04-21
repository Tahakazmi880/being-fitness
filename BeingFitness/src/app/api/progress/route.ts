import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Progress } from "@/models/Progress";
import { createProgressSchema } from "@/lib/validators";

export async function GET(request: Request) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    const progress = await Progress.find({ userId: user.id })
      .sort({ date: -1 })
      .limit(limit)
      .skip(offset)
      .lean();

    const total = await Progress.countDocuments({ userId: user.id });

    return NextResponse.json({
      progress,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("Error fetching progress:", error);
    return NextResponse.json({ message: "Unable to fetch progress" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createProgressSchema.parse(body);

    await connectToDatabase();

    const progress = await Progress.create({
      ...parsed,
      userId: user.id,
      date: parsed.date ? new Date(parsed.date) : new Date(),
    });

    return NextResponse.json({
      progress,
      message: "Progress entry created successfully",
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid progress data", error }, { status: 400 });
    }

    console.error("Error creating progress:", error);
    return NextResponse.json({ message: "Unable to create progress entry" }, { status: 500 });
  }
}