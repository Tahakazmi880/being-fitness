import { NextRequest, NextResponse } from "next/server";
import { getUserFromSession } from "@/lib/auth";
import { Workout } from "@/models/Workout";
import { Nutrition } from "@/models/Nutrition";
import { Progress } from "@/models/Progress";
import { Goal } from "@/models/Goal";

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "workouts";
    const range = searchParams.get("range") || "month";
    const format = searchParams.get("format") || "pdf";

    // Calculate date range
    const now = new Date();
    let startDate: Date;

    switch (range) {
      case "week":
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "month":
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case "quarter":
        startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
        break;
      case "year":
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(0); // All time
    }

    let data: any = {};
    let filename = `${type}-report-${range}`;

    // Fetch data based on report type
    switch (type) {
      case "workouts":
        data.workouts = await Workout.find({
          userId: user._id,
          date: { $gte: startDate },
        }).sort({ date: -1 });
        break;

      case "nutrition":
        data.nutrition = await Nutrition.find({
          userId: user._id,
          date: { $gte: startDate },
        }).sort({ date: -1 });
        break;

      case "progress":
        data.progress = await Progress.find({
          userId: user._id,
          date: { $gte: startDate },
        }).sort({ date: -1 });
        break;

      case "goals":
        data.goals = await Goal.find({
          userId: user._id,
          createdAt: { $gte: startDate },
        }).sort({ createdAt: -1 });
        break;

      case "comprehensive":
        data = {
          workouts: await Workout.find({
            userId: user._id,
            date: { $gte: startDate },
          }).sort({ date: -1 }),
          nutrition: await Nutrition.find({
            userId: user._id,
            date: { $gte: startDate },
          }).sort({ date: -1 }),
          progress: await Progress.find({
            userId: user._id,
            date: { $gte: startDate },
          }).sort({ date: -1 }),
          goals: await Goal.find({
            userId: user._id,
            createdAt: { $gte: startDate },
          }).sort({ createdAt: -1 }),
        };
        break;

      default:
        return NextResponse.json({ error: "Invalid report type" }, { status: 400 });
    }

    // Generate response based on format
    if (format === "json") {
      return NextResponse.json(data, {
        headers: {
          "Content-Disposition": `attachment; filename="${filename}.json"`,
        },
      });
    }

    if (format === "csv") {
      const csv = generateCSV(data, type);
      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="${filename}.csv"`,
        },
      });
    }

    if (format === "pdf") {
      // For PDF generation, we'd typically use a library like puppeteer or pdfkit
      // For now, return JSON as the PDF would require additional setup
      const pdfContent = generatePDFContent(data, type, range);
      return new NextResponse(pdfContent, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}.pdf"`,
        },
      });
    }

    return NextResponse.json({ error: "Invalid format" }, { status: 400 });
  } catch (error) {
    console.error("Reports API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function generateCSV(data: any, type: string): string {
  let csv = "";

  switch (type) {
    case "workouts":
      csv = "Date,Name,Duration,Difficulty,Category,Exercises\n";
      data.workouts.forEach((workout: any) => {
        csv += `${workout.date},${workout.name},${workout.duration},${workout.difficulty},${workout.category},"${workout.exercises.join("; ")}"\n`;
      });
      break;

    case "nutrition":
      csv = "Date,Meal Type,Total Calories,Total Protein,Total Carbs,Total Fat,Foods\n";
      data.nutrition.forEach((entry: any) => {
        const foods = entry.foods.map((f: any) => `${f.name} (${f.quantity}${f.unit})`).join("; ");
        csv += `${entry.date},${entry.mealType},${entry.totalCalories},${entry.totalProtein},${entry.totalCarbs},${entry.totalFat},"${foods}"\n`;
      });
      break;

    case "progress":
      csv = "Date,Weight,Body Fat,Measurements,Notes\n";
      data.progress.forEach((progress: any) => {
        csv += `${progress.date},${progress.weight || ""},${progress.bodyFat || ""},"${JSON.stringify(progress.measurements || {})}","${progress.notes || ""}"\n`;
      });
      break;

    case "goals":
      csv = "Title,Description,Target Value,Current Value,Deadline,Status,Type\n";
      data.goals.forEach((goal: any) => {
        csv += `"${goal.title}","${goal.description}",${goal.targetValue || ""},${goal.currentValue || ""},${goal.deadline || ""},${goal.status},"${goal.type}"\n`;
      });
      break;
  }

  return csv;
}

function generatePDFContent(data: any, type: string, range: string): string {
  // This is a simplified PDF content generation
  // In a real implementation, you'd use a proper PDF library
  const content = `
    BeingFitness Report
    Report Type: ${type.charAt(0).toUpperCase() + type.slice(1)}
    Date Range: ${range.charAt(0).toUpperCase() + range.slice(1)}
    Generated: ${new Date().toISOString()}

    ${JSON.stringify(data, null, 2)}
  `;

  // For demonstration, return as plain text
  // In production, this would generate actual PDF binary data
  return content;
}