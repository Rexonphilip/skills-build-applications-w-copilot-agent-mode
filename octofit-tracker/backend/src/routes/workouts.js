import { Router } from 'express';
const workoutsRouter = Router();
// GET /api/workouts - Get all workout suggestions
workoutsRouter.get('/', (req, res) => {
    res.json({
        message: 'Workouts endpoint',
        workouts: []
    });
});
// POST /api/workouts - Create a new workout
workoutsRouter.post('/', (req, res) => {
    res.status(201).json({
        message: 'Workout created',
        workout: req.body
    });
});
// GET /api/workouts/:id - Get workout by ID
workoutsRouter.get('/:id', (req, res) => {
    res.json({
        message: `Workout ${req.params.id}`,
        workoutId: req.params.id
    });
});
export default workoutsRouter;
//# sourceMappingURL=workouts.js.map