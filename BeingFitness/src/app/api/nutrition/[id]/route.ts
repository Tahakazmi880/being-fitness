import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Nutrition } from "@/models/Nutrition";
import { createNutritionSchema } from "@/lib/validators";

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

    const nutrition = await Nutrition.findOne({
      _id: params.id,
      userId: user.id,
    }).lean();

    if (!nutrition) {
      return NextResponse.json({ message: "Nutrition entry not found" }, { status: 404 });
    }

    return NextResponse.json({ nutrition });
  } catch (error) {
    console.error("Error fetching nutrition:", error);
    return NextResponse.json({ message: "Unable to fetch nutrition entry" }, { status: 500 });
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
    const parsed = createNutritionSchema.partial().parse(body);

    await connectToDatabase();

    const nutrition = await Nutrition.findOneAndUpdate(
      { _id: params.id, userId: user.id },
      {
        ...parsed,
        date: parsed.date ? new Date(parsed.date) : undefined,
      },
      { new: true, runValidators: true }
    ).lean();

    if (!nutrition) {
      return NextResponse.json({ message: "Nutrition entry not found" }, { status: 404 });
    }

    return NextResponse.json({
      nutrition,
      message: "Nutrition entry updated successfully",
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid nutrition data", error }, { status: 400 });
    }

    console.error("Error updating nutrition:", error);
    return NextResponse.json({ message: "Unable to update nutrition entry" }, { status: 500 });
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

    const nutrition = await Nutrition.findOneAndDelete({
      _id: params.id,
      userId: user.id,
    });

    if (!nutrition) {
      return NextResponse.json({ message: "Nutrition entry not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Nutrition entry deleted successfully" });
  } catch (error) {
    console.error("Error deleting nutrition:", error);
    return NextResponse.json({ message: "Unable to delete nutrition entry" }, { status: 500 });
  }
}