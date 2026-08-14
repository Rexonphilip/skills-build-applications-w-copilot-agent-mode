import mongoose from 'mongoose';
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
declare const User: Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
export default User;
//# sourceMappingURL=user.d.ts.map