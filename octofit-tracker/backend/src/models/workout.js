import mongoose, { Schema } from 'mongoose';
const workoutSchema = new Schema({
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
}, { timestamps: true });
const Workout = mongoose.models.Workout ||
    mongoose.model('Workout', workoutSchema);
export default Workout;
//# sourceMappingURL=workout.js.map