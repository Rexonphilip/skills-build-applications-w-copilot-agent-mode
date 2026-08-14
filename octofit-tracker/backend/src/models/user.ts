import mongoose, { Schema } from 'mongoose';
import type { Model } from 'mongoose';

export interface IUser {
  fullName: string;
  email: string;
  age: number;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  team?: mongoose.Types.ObjectId;
  weeklyGoalMinutes: number;
  points: number;
}

const userSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    age: { type: Number, required: true, min: 13 },
    fitnessLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    team: { type: Schema.Types.ObjectId, ref: 'Team' },
    weeklyGoalMinutes: { type: Number, required: true, min: 30 },
    points: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

const User =
  (mongoose.models.User as Model<IUser> | undefined) || mongoose.model<IUser>('User', userSchema);

export default User;