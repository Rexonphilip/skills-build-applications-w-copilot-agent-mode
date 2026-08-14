import mongoose, { Schema } from 'mongoose';
import type { Model } from 'mongoose';

export interface IWorkout {
  title: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  durationMinutes: number;
  targetAreas: string[];
  equipment: string[];
  description: string;
}

const workoutSchema = new Schema<IWorkout>(
  {
    title: { type: String, required: true, trim: true },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    durationMinutes: { type: Number, required: true, min: 10 },
    targetAreas: [{ type: String, required: true, trim: true }],
    equipment: [{ type: String, required: true, trim: true }],
    description: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Workout =
  (mongoose.models.Workout as Model<IWorkout> | undefined) ||
  mongoose.model<IWorkout>('Workout', workoutSchema);

export default Workout;