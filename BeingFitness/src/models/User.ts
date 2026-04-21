import { Schema, model, models, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    profilePicture: {
      type: String,
      default: "",
      trim: true,
    },
    bio: {
      type: String,
      default: "",
      trim: true,
    },
    heightCm: {
      type: Number,
      default: null,
    },
    weightKg: {
      type: Number,
      default: null,
    },
    gender: {
      type: String,
      default: "",
      trim: true,
    },
    birthDate: {
      type: Date,
      default: null,
    },
    resetPasswordToken: {
      type: String,
      default: null,
    },
    resetPasswordExpiresAt: {
      type: Date,
      default: null,
    },
    settings: {
      type: {
        units: {
          weight: { type: String, enum: ["kg", "lbs"], default: "kg" },
          height: { type: String, enum: ["cm", "ft"], default: "cm" },
          distance: { type: String, enum: ["km", "miles"], default: "km" },
        },
        notifications: {
          workoutReminders: { type: Boolean, default: true },
          mealReminders: { type: Boolean, default: false },
          goalUpdates: { type: Boolean, default: true },
          weeklyReports: { type: Boolean, default: true },
        },
        privacy: {
          profileVisibility: { type: String, enum: ["public", "friends", "private"], default: "public" },
          showProgress: { type: Boolean, default: true },
          showStats: { type: Boolean, default: true },
        },
        goals: {
          weeklyWorkoutTarget: { type: Number, default: 3, min: 1, max: 7 },
          dailyCalorieTarget: { type: Number, default: 2000, min: 1000, max: 5000 },
          weeklyWeightChange: { type: Number, default: 0.5, min: 0, max: 2 },
        },
      },
      default: {},
    },
  },
  {
    timestamps: true,
  },
);

export type UserDocument = InferSchemaType<typeof userSchema> & {
  _id: string;
};

export const User = models.User || model("User", userSchema);
