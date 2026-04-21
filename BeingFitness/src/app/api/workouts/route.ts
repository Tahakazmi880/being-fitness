import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Workout } from "@/models/Workout";
import { createWorkoutSchema } from "@/lib/validators";

export async function GET(request: Request) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");
    const category = searchParams.get("category");
    const completed = searchParams.get("completed");

    const query: any = { userId: user.id };
    if (category) query.category = category;
    if (completed !== null) query.completed = completed === "true";

    const workouts = await Workout.find(query)
      .sort({ date: -1 })
      .limit(limit)
      .skip(offset)
      .lean();

    const total = await Workout.countDocuments(query);

    return NextResponse.json({
      workouts,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("Error fetching workouts:", error);
    return NextResponse.json({ message: "Unable to fetch workouts" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createWorkoutSchema.parse(body);

    await connectToDatabase();

    const workout = await Workout.create({
      ...parsed,
      userId: user.id,
      date: parsed.date ? new Date(parsed.date) : new Date(),
    });

    return NextResponse.json({
      workout,
      message: "Workout created successfully",
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid workout data", error }, { status: 400 });
    }

    console.error("Error creating workout:", error);
    return NextResponse.json({ message: "Unable to create workout" }, { status: 500 });
  }
}