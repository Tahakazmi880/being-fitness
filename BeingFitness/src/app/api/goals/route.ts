import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Goal } from "@/models/Goal";
import { createGoalSchema, updateGoalSchema } from "@/lib/validators";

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
    const completed = searchParams.get("completed");
    const type = searchParams.get("type");

    const query: any = { userId: user.id };
    if (completed !== null) query.completed = completed === "true";
    if (type) query.type = type;

    const goals = await Goal.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(offset)
      .lean();

    const total = await Goal.countDocuments(query);

    return NextResponse.json({
      goals,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("Error fetching goals:", error);
    return NextResponse.json({ message: "Unable to fetch goals" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createGoalSchema.parse(body);

    await connectToDatabase();

    const goal = await Goal.create({
      ...parsed,
      userId: user.id,
      targetDate: parsed.targetDate ? new Date(parsed.targetDate) : undefined,
    });

    return NextResponse.json({
      goal,
      message: "Goal created successfully",
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid goal data", error }, { status: 400 });
    }

    console.error("Error creating goal:", error);
    return NextResponse.json({ message: "Unable to create goal" }, { status: 500 });
  }
}