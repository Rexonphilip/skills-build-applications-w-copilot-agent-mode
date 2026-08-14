import mongoose, { Schema } from 'mongoose';
import type { Model } from 'mongoose';

export interface ILeaderboard {
  user: mongoose.Types.ObjectId;
  team: mongoose.Types.ObjectId;
  points: number;
  rank: number;
  periodLabel: string;
}

const leaderboardSchema = new Schema<ILeaderboard>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    points: { type: Number, required: true, min: 0 },
    rank: { type: Number, required: true, min: 1 },
    periodLabel: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Leaderboard =
  (mongoose.models.Leaderboard as Model<ILeaderboard> | undefined) ||
  mongoose.model<ILeaderboard>('Leaderboard', leaderboardSchema);

export default Leaderboard;