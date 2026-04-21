import { Schema, model, models, type InferSchemaType } from "mongoose";

const notificationSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["workout_completed", "goal_achieved", "new_follower", "forum_response", "reminder", "system"],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    read: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Schema.Types.Mixed, // Additional data like workoutId, goalId, etc.
    },
  },
  {
    timestamps: true,
  }
);

export type NotificationType = InferSchemaType<typeof notificationSchema>;
export const Notification = models.Notification || model("Notification", notificationSchema);