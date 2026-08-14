import mongoose, { Schema } from 'mongoose';
const activitySchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    activityType: {
        type: String,
        enum: ['run', 'cycle', 'strength', 'yoga', 'hiit', 'walk'],
        required: true,
    },
    durationMinutes: { type: Number, required: true, min: 5 },
    distanceKm: { type: Number, min: 0 },
    caloriesBurned: { type: Number, required: true, min: 10 },
    performedAt: { type: Date, required: true },
    notes: { type: String, trim: true },
}, { timestamps: true });
const Activity = mongoose.models.Activity ||
    mongoose.model('Activity', activitySchema);
export default Activity;
//# sourceMappingURL=activity.js.map