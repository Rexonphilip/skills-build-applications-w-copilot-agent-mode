import mongoose from 'mongoose';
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
declare const Activity: Model<IActivity, {}, {}, {}, mongoose.Document<unknown, {}, IActivity, {}, mongoose.DefaultSchemaOptions> & IActivity & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IActivity>;
export default Activity;
//# sourceMappingURL=activity.d.ts.map