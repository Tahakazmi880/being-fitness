import { Schema, model, models, type InferSchemaType } from "mongoose";

const measurementSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  value: {
    type: Number,
    required: true,
    min: 0,
  },
  unit: {
    type: String,
    default: "cm",
    trim: true,
  },
});

const progressSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    weight: {
      type: Number,
      min: 0,
    },
    bodyFat: {
      type: Number,
      min: 0,
      max: 100,
    },
    measurements: [measurementSchema],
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

export type ProgressType = InferSchemaType<typeof progressSchema>;
export const Progress = models.Progress || model("Progress", progressSchema);