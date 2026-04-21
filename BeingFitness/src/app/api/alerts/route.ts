import { NextRequest, NextResponse } from "next/server";
import { getUserFromSession } from "@/lib/auth";
import { Workout } from "@/models/Workout";
import { Goal } from "@/models/Goal";
import { Notification } from "@/models/Notification";

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const now = new Date();
    const alerts = [];

    // Check for upcoming workouts (next 24 hours)
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const upcomingWorkouts = await Workout.find({
      userId: user._id,
      date: { $gte: now, $lte: tomorrow },
      completed: false,
    }).sort({ date: 1 });

    for (const workout of upcomingWorkouts) {
      const timeDiff = workout.date.getTime() - now.getTime();
      const hoursUntil = Math.floor(timeDiff / (1000 * 60 * 60));

      if (hoursUntil <= 2) {
        alerts.push({
          id: `workout-${workout._id}`,
          type: "workout_reminder",
          title: "Upcoming Workout",
          message: `${workout.name} scheduled in ${hoursUntil} hour${hoursUntil !== 1 ? 's' : ''}`,
          priority: "high",
          timestamp: workout.date,
          data: { workoutId: workout._id },
        });
      }
    }

    // Check for goal deadlines (next 7 days)
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const upcomingGoals = await Goal.find({
      userId: user._id,
      deadline: { $gte: now, $lte: nextWeek },
      status: { $ne: "completed" },
    }).sort({ deadline: 1 });

    for (const goal of upcomingGoals) {
      const timeDiff = goal.deadline.getTime() - now.getTime();
      const daysUntil = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

      alerts.push({
        id: `goal-${goal._id}`,
        type: "goal_deadline",
        title: "Goal Deadline Approaching",
        message: `"${goal.title}" deadline in ${daysUntil} day${daysUntil !== 1 ? 's' : ''}`,
        priority: daysUntil <= 1 ? "high" : "medium",
        timestamp: goal.deadline,
        data: { goalId: goal._id },
      });
    }

    // Check for meal reminders based on user settings
    if (user.settings?.notifications?.mealReminders) {
      const mealTimes = [
        { name: "Breakfast", hour: 8 },
        { name: "Lunch", hour: 12 },
        { name: "Dinner", hour: 18 },
        { name: "Snack", hour: 15 },
      ];

      for (const meal of mealTimes) {
        const mealTime = new Date(now);
        mealTime.setHours(meal.hour, 0, 0, 0);

        if (mealTime > now && mealTime.getTime() - now.getTime() <= 60 * 60 * 1000) { // Within next hour
          alerts.push({
            id: `meal-${meal.name.toLowerCase()}-${mealTime.getDate()}`,
            type: "meal_reminder",
            title: "Meal Time",
            message: `Time for ${meal.name.toLowerCase()}!`,
            priority: "medium",
            timestamp: mealTime,
            data: { mealType: meal.name.toLowerCase() },
          });
        }
      }
    }

    // Sort alerts by timestamp
    alerts.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

    return NextResponse.json({ alerts });
  } catch (error) {
    console.error("Alerts API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/alerts - Create a custom alert
export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, message, type, priority = "medium", scheduledFor } = body;

    // Create a notification for the alert
    const notification = new Notification({
      userId: user._id,
      title,
      message,
      type: type || "custom_alert",
      priority,
      scheduledFor: scheduledFor ? new Date(scheduledFor) : new Date(),
      read: false,
    });

    await notification.save();

    return NextResponse.json({
      message: "Alert created successfully",
      alert: notification,
    });
  } catch (error) {
    console.error("Create alert error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}