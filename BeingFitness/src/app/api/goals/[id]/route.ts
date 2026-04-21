import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Goal } from "@/models/Goal";
import { updateGoalSchema } from "@/lib/validators";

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

    const goal = await Goal.findOne({
      _id: params.id,
      userId: user.id,
    }).lean();

    if (!goal) {
      return NextResponse.json({ message: "Goal not found" }, { status: 404 });
    }

    return NextResponse.json({ goal });
  } catch (error) {
    console.error("Error fetching goal:", error);
    return NextResponse.json({ message: "Unable to fetch goal" }, { status: 500 });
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
    const parsed = updateGoalSchema.parse(body);

    await connectToDatabase();

    const updateData: any = { ...parsed };
    if (parsed.targetDate) updateData.targetDate = new Date(parsed.targetDate);
    if (parsed.completed) updateData.completedDate = new Date();

    const goal = await Goal.findOneAndUpdate(
      { _id: params.id, userId: user.id },
      updateData,
      { new: true, runValidators: true }
    ).lean();

    if (!goal) {
      return NextResponse.json({ message: "Goal not found" }, { status: 404 });
    }

    return NextResponse.json({
      goal,
      message: "Goal updated successfully",
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid goal data", error }, { status: 400 });
    }

    console.error("Error updating goal:", error);
    return NextResponse.json({ message: "Unable to update goal" }, { status: 500 });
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

    const goal = await Goal.findOneAndDelete({
      _id: params.id,
      userId: user.id,
    });

    if (!goal) {
      return NextResponse.json({ message: "Goal not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Goal deleted successfully" });
  } catch (error) {
    console.error("Error deleting goal:", error);
    return NextResponse.json({ message: "Unable to delete goal" }, { status: 500 });
  }
}