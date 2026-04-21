import { Schema, model, models, type InferSchemaType } from "mongoose";

const exerciseSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  sets: {
    type: Number,
    required: true,
    min: 1,
  },
  reps: {
    type: Number,
    required: true,
    min: 1,
  },
  weight: {
    type: Number,
    default: 0,
    min: 0,
  },
  notes: {
    type: String,
    default: "",
    trim: true,
  },
});

const workoutSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ["strength", "cardio", "flexibility", "sports", "other"],
      default: "other",
    },
    exercises: [exerciseSchema],
    date: {
      type: Date,
      default: Date.now,
    },
    duration: {
      type: Number, // in minutes
      default: 0,
      min: 0,
    },
    calories: {
      type: Number,
      default: 0,
      min: 0,
    },
    notes: {
      type: String,
      default: "",
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export type WorkoutType = InferSchemaType<typeof workoutSchema>;
export const Workout = models.Workout || model("Workout", workoutSchema);