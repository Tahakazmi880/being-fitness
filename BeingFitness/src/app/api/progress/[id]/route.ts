import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Progress } from "@/models/Progress";
import { createProgressSchema } from "@/lib/validators";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();

    const progress = await Progress.findOne({
      _id: params.id,
      userId: user.id,
    }).lean();

    if (!progress) {
      return NextResponse.json({ message: "Progress entry not found" }, { status: 404 });
    }

    return NextResponse.json({ progress });
  } catch (error) {
    console.error("Error fetching progress:", error);
    return NextResponse.json({ message: "Unable to fetch progress entry" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createProgressSchema.partial().parse(body);

    await connectToDatabase();

    const progress = await Progress.findOneAndUpdate(
      { _id: params.id, userId: user.id },
      {
        ...parsed,
        date: parsed.date ? new Date(parsed.date) : undefined,
      },
      { new: true, runValidators: true }
    ).lean();

    if (!progress) {
      return NextResponse.json({ message: "Progress entry not found" }, { status: 404 });
    }

    return NextResponse.json({
      progress,
      message: "Progress entry updated successfully",
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid progress data", error }, { status: 400 });
    }

    console.error("Error updating progress:", error);
    return NextResponse.json({ message: "Unable to update progress entry" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();

    const progress = await Progress.findOneAndDelete({
      _id: params.id,
      userId: user.id,
    });

    if (!progress) {
      return NextResponse.json({ message: "Progress entry not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Progress entry deleted successfully" });
  } catch (error) {
    console.error("Error deleting progress:", error);
    return NextResponse.json({ message: "Unable to delete progress entry" }, { status: 500 });
  }
}