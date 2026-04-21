import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Workout } from "@/models/Workout";
import { updateWorkoutSchema } from "@/lib/validators";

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

    const workout = await Workout.findOne({
      _id: params.id,
      userId: user.id,
    }).lean();

    if (!workout) {
      return NextResponse.json({ message: "Workout not found" }, { status: 404 });
    }

    return NextResponse.json({ workout });
  } catch (error) {
    console.error("Error fetching workout:", error);
    return NextResponse.json({ message: "Unable to fetch workout" }, { status: 500 });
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
    const parsed = updateWorkoutSchema.parse(body);

    await connectToDatabase();

    const workout = await Workout.findOneAndUpdate(
      { _id: params.id, userId: user.id },
      {
        ...parsed,
        date: parsed.date ? new Date(parsed.date) : undefined,
      },
      { new: true, runValidators: true }
    ).lean();

    if (!workout) {
      return NextResponse.json({ message: "Workout not found" }, { status: 404 });
    }

    return NextResponse.json({
      workout,
      message: "Workout updated successfully",
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid workout data", error }, { status: 400 });
    }

    console.error("Error updating workout:", error);
    return NextResponse.json({ message: "Unable to update workout" }, { status: 500 });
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

    const workout = await Workout.findOneAndDelete({
      _id: params.id,
      userId: user.id,
    });

    if (!workout) {
      return NextResponse.json({ message: "Workout not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Workout deleted successfully" });
  } catch (error) {
    console.error("Error deleting workout:", error);
    return NextResponse.json({ message: "Unable to delete workout" }, { status: 500 });
  }
}