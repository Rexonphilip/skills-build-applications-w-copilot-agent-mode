import mongoose, { Schema } from 'mongoose';
const userSchema = new Schema({
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    age: { type: Number, required: true, min: 13 },
    fitnessLevel: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        required: true,
    },
    team: { type: Schema.Types.ObjectId, ref: 'Team' },
    weeklyGoalMinutes: { type: Number, required: true, min: 30 },
    points: { type: Number, default: 0, min: 0 },
}, { timestamps: true });
const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;
//# sourceMappingURL=user.js.map