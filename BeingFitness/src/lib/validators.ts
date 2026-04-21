import { z } from "zod";

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, "Name is required"),
    username: z
      .string()
      .trim()
      .min(3, "Username is required")
      .max(24, "Username is too long")
      .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers, or underscores only"),
    email: z.string().trim().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Confirm your password"),
    profilePicture: z.string().trim().url("Enter a valid image URL").or(z.literal("")).optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const signInSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  username: z
    .string()
    .trim()
    .min(3, "Username is required")
    .max(24, "Username is too long")
    .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers, or underscores only"),
  email: z.string().trim().email("Enter a valid email"),
  profilePicture: z.string().trim().url("Enter a valid image URL").or(z.literal("")),
  bio: z.string().trim().max(280, "Bio is too long").optional().default(""),
  gender: z.string().trim().optional().default(""),
  heightCm: z
    .union([z.number().nonnegative(), z.null()])
    .optional()
    .default(null),
  weightKg: z
    .union([z.number().nonnegative(), z.null()])
    .optional()
    .default(null),
  birthDate: z.string().optional().default(""),
});

export const createWorkoutSchema = z.object({
  name: z.string().trim().min(1, "Workout name is required"),
  category: z.enum(["strength", "cardio", "flexibility", "sports", "other"]),
  exercises: z.array(
    z.object({
      name: z.string().trim().min(1, "Exercise name is required"),
      sets: z.number().int().min(1, "At least 1 set required"),
      reps: z.number().int().min(1, "At least 1 rep required"),
      weight: z.number().min(0, "Weight cannot be negative").optional().default(0),
      notes: z.string().trim().optional().default(""),
    })
  ).min(1, "At least one exercise required"),
  duration: z.number().int().min(0, "Duration cannot be negative").optional().default(0),
  calories: z.number().min(0, "Calories cannot be negative").optional().default(0),
  notes: z.string().trim().optional().default(""),
  date: z.string().optional(),
});

export const updateWorkoutSchema = createWorkoutSchema.partial().extend({
  completed: z.boolean().optional(),
});

export const createNutritionSchema = z.object({
  mealType: z.enum(["breakfast", "lunch", "dinner", "snacks"]),
  foods: z.array(
    z.object({
      name: z.string().trim().min(1, "Food name is required"),
      quantity: z.number().min(0, "Quantity cannot be negative"),
      unit: z.string().trim().optional().default("g"),
      calories: z.number().min(0, "Calories cannot be negative").optional().default(0),
      protein: z.number().min(0, "Protein cannot be negative").optional().default(0),
      carbs: z.number().min(0, "Carbs cannot be negative").optional().default(0),
      fat: z.number().min(0, "Fat cannot be negative").optional().default(0),
    })
  ).min(1, "At least one food item required"),
  notes: z.string().trim().optional().default(""),
  date: z.string().optional(),
});

export const createProgressSchema = z.object({
  weight: z.number().min(0, "Weight cannot be negative").optional(),
  bodyFat: z.number().min(0).max(100, "Body fat must be between 0-100%").optional(),
  measurements: z.array(
    z.object({
      name: z.string().trim().min(1, "Measurement name is required"),
      value: z.number().min(0, "Value cannot be negative"),
      unit: z.string().trim().optional().default("cm"),
    })
  ).optional().default([]),
  notes: z.string().trim().optional().default(""),
  date: z.string().optional(),
});

export const createGoalSchema = z.object({
  title: z.string().trim().min(1, "Goal title is required"),
  description: z.string().trim().optional().default(""),
  type: z.enum(["weight_loss", "weight_gain", "muscle_gain", "endurance", "strength", "flexibility", "custom"]),
  targetValue: z.number().min(0, "Target value cannot be negative"),
  unit: z.string().trim().optional().default(""),
  targetDate: z.string().optional(),
});

export const updateGoalSchema = z.object({
  title: z.string().trim().min(1, "Goal title is required").optional(),
  description: z.string().trim().optional(),
  targetValue: z.number().min(0, "Target value cannot be negative").optional(),
  unit: z.string().trim().optional(),
  targetDate: z.string().optional(),
  currentValue: z.number().min(0, "Current value cannot be negative").optional(),
  completed: z.boolean().optional(),
});

export const createNotificationSchema = z.object({
  type: z.enum(["workout_completed", "goal_achieved", "new_follower", "forum_response", "reminder", "system"]),
  title: z.string().trim().min(1, "Title is required"),
  message: z.string().trim().min(1, "Message is required"),
  data: z.record(z.any()).optional(),
});

export const searchSchema = z.object({
  query: z.string().trim().optional(),
  category: z.string().trim().optional(),
  limit: z.number().int().min(1).max(100).optional().default(20),
  offset: z.number().int().min(0).optional().default(0),
});
