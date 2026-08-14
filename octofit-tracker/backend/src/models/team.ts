import mongoose, { Schema } from 'mongoose';
import type { Model } from 'mongoose';

export interface ITeam {
  name: string;
  city: string;
  motto: string;
  totalPoints: number;
}

const teamSchema = new Schema<ITeam>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    city: { type: String, required: true, trim: true },
    motto: { type: String, required: true, trim: true },
    totalPoints: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

const Team =
  (mongoose.models.Team as Model<ITeam> | undefined) || mongoose.model<ITeam>('Team', teamSchema);

export default Team;