import mongoose from 'mongoose';
import type { Model } from 'mongoose';
export interface ITeam {
    name: string;
    city: string;
    motto: string;
    totalPoints: number;
}
declare const Team: Model<ITeam, {}, {}, {}, mongoose.Document<unknown, {}, ITeam, {}, mongoose.DefaultSchemaOptions> & ITeam & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, ITeam>;
export default Team;
//# sourceMappingURL=team.d.ts.map