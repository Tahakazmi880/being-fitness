import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { getUserFromSession } from "@/lib/auth";
import { Workout } from "@/models/Workout";
import { Nutrition } from "@/models/Nutrition";
import { Progress } from "@/models/Progress";

export async function GET(request: Request) {
  try {
    const user = await getUserFromSession();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "30d"; // 7d, 30d, 90d, 1y

    // Calculate date range
    const now = new Date();
    let startDate = new Date();

    switch (period) {
      case "7d":
        startDate.setDate(now.getDate() - 7);
        break;
      case "30d":
        startDate.setDate(now.getDate() - 30);
        break;
      case "90d":
        startDate.setDate(now.getDate() - 90);
        break;
      case "1y":
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        startDate.setDate(now.getDate() - 30);
    }

    // Workout Analytics
    const workouts = await Workout.find({
      userId: user.id,
      date: { $gte: startDate },
    }).sort({ date: 1 }).lean();

    const workoutStats = {
      totalWorkouts: workouts.length,
      totalDuration: workouts.reduce((sum, w) => sum + w.duration, 0),
      totalCalories: workouts.reduce((sum, w) => sum + w.calories, 0),
      completedWorkouts: workouts.filter(w => w.completed).length,
      categoryBreakdown: workouts.reduce((acc, w) => {
        acc[w.category] = (acc[w.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      weeklyData: getWeeklyData(workouts, startDate, "workout"),
    };

    // Nutrition Analytics
    const nutrition = await Nutrition.find({
      userId: user.id,
      date: { $gte: startDate },
    }).sort({ date: 1 }).lean();

    const nutritionStats = {
      totalEntries: nutrition.length,
      totalCalories: nutrition.reduce((sum, n) => sum + n.totalCalories, 0),
      totalProtein: nutrition.reduce((sum, n) => sum + n.totalProtein, 0),
      totalCarbs: nutrition.reduce((sum, n) => sum + n.totalCarbs, 0),
      totalFat: nutrition.reduce((sum, n) => sum + n.totalFat, 0),
      mealTypeBreakdown: nutrition.reduce((acc, n) => {
        acc[n.mealType] = (acc[n.mealType] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      dailyCalories: getDailyData(nutrition, startDate, "calories"),
    };

    // Progress Analytics
    const progress = await Progress.find({
      userId: user.id,
      date: { $gte: startDate },
    }).sort({ date: 1 }).lean();

    const progressStats = {
      totalEntries: progress.length,
      weightData: progress.filter(p => p.weight).map(p => ({
        date: p.date,
        weight: p.weight,
      })),
      bodyFatData: progress.filter(p => p.bodyFat).map(p => ({
        date: p.date,
        bodyFat: p.bodyFat,
      })),
      latestWeight: progress.filter(p => p.weight).sort((a, b) => b.date.getTime() - a.date.getTime())[0]?.weight,
      latestBodyFat: progress.filter(p => p.bodyFat).sort((a, b) => b.date.getTime() - a.date.getTime())[0]?.bodyFat,
    };

    return NextResponse.json({
      workoutStats,
      nutritionStats,
      progressStats,
      period,
    });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    return NextResponse.json({ message: "Unable to fetch analytics" }, { status: 500 });
  }
}

function getWeeklyData(items: any[], startDate: Date, type: string) {
  const weeks = [];
  const current = new Date(startDate);

  while (current <= new Date()) {
    const weekStart = new Date(current);
    const weekEnd = new Date(current);
    weekEnd.setDate(weekEnd.getDate() + 6);

    let count = 0;
    if (type === "workout") {
      count = items.filter(item =>
        item.date >= weekStart && item.date <= weekEnd
      ).length;
    }

    weeks.push({
      week: `${weekStart.getMonth() + 1}/${weekStart.getDate()}`,
      count,
    });

    current.setDate(current.getDate() + 7);
  }

  return weeks;
}

function getDailyData(items: any[], startDate: Date, field: string) {
  const days = [];
  const current = new Date(startDate);

  while (current <= new Date()) {
    const dayStart = new Date(current);
    const dayEnd = new Date(current);
    dayEnd.setHours(23, 59, 59, 999);

    const dayItems = items.filter(item =>
      item.date >= dayStart && item.date <= dayEnd
    );

    let value = 0;
    if (field === "calories") {
      value = dayItems.reduce((sum, item) => sum + item.totalCalories, 0);
    }

    days.push({
      date: current.toISOString().split('T')[0],
      value,
    });

    current.setDate(current.getDate() + 1);
  }

  return days;
}