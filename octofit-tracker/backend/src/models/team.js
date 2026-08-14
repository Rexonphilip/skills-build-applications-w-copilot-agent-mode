import mongoose, { Schema } from 'mongoose';
const teamSchema = new Schema({
    name: { type: String, required: true, unique: true, trim: true },
    city: { type: String, required: true, trim: true },
    motto: { type: String, required: true, trim: true },
    totalPoints: { type: Number, default: 0, min: 0 },
}, { timestamps: true });
const Team = mongoose.models.Team || mongoose.model('Team', teamSchema);
export default Team;
//# sourceMappingURL=team.js.map