import { Router } from 'express';
import Workout from '../models/workout.js';
const workoutsRouter = Router();
// GET /api/workouts - Get all workout suggestions
workoutsRouter.get('/', async (req, res) => {
    try {
        const workouts = await Workout.find().sort({ difficulty: 1, durationMinutes: 1 });
        res.json({ message: 'Workouts endpoint', count: workouts.length, workouts });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch workouts', error });
    }
});
// POST /api/workouts - Create a new workout
workoutsRouter.post('/', async (req, res) => {
    try {
        const workout = await Workout.create(req.body);
        res.status(201).json({ message: 'Workout created', workout });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to create workout', error });
    }
});
// GET /api/workouts/:id - Get workout by ID
workoutsRouter.get('/:id', async (req, res) => {
    try {
        const workout = await Workout.findById(req.params.id);
        if (!workout) {
            res.status(404).json({ message: 'Workout not found' });
            return;
        }
        res.json({ message: `Workout ${req.params.id}`, workout });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to fetch workout', error });
    }
});
export default workoutsRouter;
//# sourceMappingURL=workouts.js.map