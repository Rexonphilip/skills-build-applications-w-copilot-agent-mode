import mongoose from 'mongoose';
import type { Model } from 'mongoose';
export interface IWorkout {
    title: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    durationMinutes: number;
    targetAreas: string[];
    equipment: string[];
    description: string;
}
declare const Workout: Model<IWorkout, {}, {}, {}, mongoose.Document<unknown, {}, IWorkout, {}, mongoose.DefaultSchemaOptions> & IWorkout & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IWorkout>;
export default Workout;
//# sourceMappingURL=workout.d.ts.map