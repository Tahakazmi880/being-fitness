import { Schema, model, models, type InferSchemaType } from "mongoose";

const foodItemSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
  },
  unit: {
    type: String,
    default: "g",
    trim: true,
  },
  calories: {
    type: Number,
    default: 0,
    min: 0,
  },
  protein: {
    type: Number,
    default: 0,
    min: 0,
  },
  carbs: {
    type: Number,
    default: 0,
    min: 0,
  },
  fat: {
    type: Number,
    default: 0,
    min: 0,
  },
});

const nutritionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mealType: {
      type: String,
      enum: ["breakfast", "lunch", "dinner", "snacks"],
      required: true,
    },
    foods: [foodItemSchema],
    date: {
      type: Date,
      default: Date.now,
    },
    totalCalories: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalProtein: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalCarbs: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalFat: {
      type: Number,
      default: 0,
      min: 0,
    },
    notes: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Calculate totals before saving
nutritionSchema.pre("save", function (next) {
  this.totalCalories = this.foods.reduce((sum, food) => sum + food.calories, 0);
  this.totalProtein = this.foods.reduce((sum, food) => sum + food.protein, 0);
  this.totalCarbs = this.foods.reduce((sum, food) => sum + food.carbs, 0);
  this.totalFat = this.foods.reduce((sum, food) => sum + food.fat, 0);
  next();
});

export type NutritionType = InferSchemaType<typeof nutritionSchema>;
export const Nutrition = models.Nutrition || model("Nutrition", nutritionSchema);