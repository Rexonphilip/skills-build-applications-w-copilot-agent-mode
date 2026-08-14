import mongoose, { Schema } from 'mongoose';
import type { Model } from 'mongoose';

export interface IActivity {
  user: mongoose.Types.ObjectId;
  team: mongoose.Types.ObjectId;
  activityType: 'run' | 'cycle' | 'strength' | 'yoga' | 'hiit' | 'walk';
  durationMinutes: number;
  distanceKm?: number;
  caloriesBurned: number;
  performedAt: Date;
  notes?: string;
}

const activitySchema = new Schema<IActivity>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    activityType: {
      type: String,
      enum: ['run', 'cycle', 'strength', 'yoga', 'hiit', 'walk'],
      required: true,
    },
    durationMinutes: { type: Number, required: true, min: 5 },
    distanceKm: { type: Number, min: 0 },
    caloriesBurned: { type: Number, required: true, min: 10 },
    performedAt: { type: Date, required: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

const Activity =
  (mongoose.models.Activity as Model<IActivity> | undefined) ||
  mongoose.model<IActivity>('Activity', activitySchema);

export default Activity;