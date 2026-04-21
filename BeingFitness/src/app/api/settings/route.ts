import { NextRequest, NextResponse } from "next/server";
import { getUserFromSession } from "@/lib/auth";
import { User } from "@/models/User";
import { z } from "zod";

const settingsSchema = z.object({
  units: z.object({
    weight: z.enum(["kg", "lbs"]),
    height: z.enum(["cm", "ft"]),
    distance: z.enum(["km", "miles"]),
  }),
  notifications: z.object({
    workoutReminders: z.boolean(),
    mealReminders: z.boolean(),
    goalUpdates: z.boolean(),
    weeklyReports: z.boolean(),
  }),
  privacy: z.object({
    profileVisibility: z.enum(["public", "friends", "private"]),
    showProgress: z.boolean(),
    showStats: z.boolean(),
  }),
  goals: z.object({
    weeklyWorkoutTarget: z.number().min(1).max(7),
    dailyCalorieTarget: z.number().min(1000).max(5000),
    weeklyWeightChange: z.number().min(0).max(2),
  }),
});

// GET /api/settings - Get user settings
export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Return user settings (default values if not set)
    const settings = user.settings || {
      units: {
        weight: "kg",
        height: "cm",
        distance: "km",
      },
      notifications: {
        workoutReminders: true,
        mealReminders: false,
        goalUpdates: true,
        weeklyReports: true,
      },
      privacy: {
        profileVisibility: "public",
        showProgress: true,
        showStats: true,
      },
      goals: {
        weeklyWorkoutTarget: 3,
        dailyCalorieTarget: 2000,
        weeklyWeightChange: 0.5,
      },
    };

    return NextResponse.json({ settings });
  } catch (error) {
    console.error("Settings GET error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT /api/settings - Update user settings
export async function PUT(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedSettings = settingsSchema.parse(body);

    // Update user settings
    await User.findByIdAndUpdate(user._id, {
      settings: validatedSettings,
    });

    return NextResponse.json({
      message: "Settings updated successfully",
      settings: validatedSettings,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid settings data", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Settings PUT error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}