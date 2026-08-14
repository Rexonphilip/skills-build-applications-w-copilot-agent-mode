import mongoose, { Schema } from 'mongoose';
const leaderboardSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    points: { type: Number, required: true, min: 0 },
    rank: { type: Number, required: true, min: 1 },
    periodLabel: { type: String, required: true, trim: true },
}, { timestamps: true });
const Leaderboard = mongoose.models.Leaderboard ||
    mongoose.model('Leaderboard', leaderboardSchema);
export default Leaderboard;
//# sourceMappingURL=leaderboard.js.map