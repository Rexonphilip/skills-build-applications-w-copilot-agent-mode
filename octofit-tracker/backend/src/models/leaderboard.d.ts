import mongoose from 'mongoose';
import type { Model } from 'mongoose';
export interface ILeaderboard {
    user: mongoose.Types.ObjectId;
    team: mongoose.Types.ObjectId;
    points: number;
    rank: number;
    periodLabel: string;
}
declare const Leaderboard: Model<ILeaderboard, {}, {}, {}, mongoose.Document<unknown, {}, ILeaderboard, {}, mongoose.DefaultSchemaOptions> & ILeaderboard & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, ILeaderboard>;
export default Leaderboard;
//# sourceMappingURL=leaderboard.d.ts.map