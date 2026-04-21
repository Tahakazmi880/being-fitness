import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Nutrition } from "@/models/Nutrition";
import { createNutritionSchema } from "@/lib/validators";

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
    const mealType = searchParams.get("mealType");
    const date = searchParams.get("date");

    const query: any = { userId: user.id };
    if (mealType) query.mealType = mealType;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    const nutrition = await Nutrition.find(query)
      .sort({ date: -1 })
      .limit(limit)
      .skip(offset)
      .lean();

    const total = await Nutrition.countDocuments(query);

    return NextResponse.json({
      nutrition,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("Error fetching nutrition:", error);
    return NextResponse.json({ message: "Unable to fetch nutrition" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createNutritionSchema.parse(body);

    await connectToDatabase();

    const nutrition = await Nutrition.create({
      ...parsed,
      userId: user.id,
      date: parsed.date ? new Date(parsed.date) : new Date(),
    });

    return NextResponse.json({
      nutrition,
      message: "Nutrition entry created successfully",
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid nutrition data", error }, { status: 400 });
    }

    console.error("Error creating nutrition:", error);
    return NextResponse.json({ message: "Unable to create nutrition entry" }, { status: 500 });
  }
}