import { Router } from 'express';
const activitiesRouter = Router();
// GET /api/activities - Get all activities
activitiesRouter.get('/', (req, res) => {
    res.json({
        message: 'Activities endpoint',
        activities: []
    });
});
// POST /api/activities - Log a new activity
activitiesRouter.post('/', (req, res) => {
    res.status(201).json({
        message: 'Activity logged',
        activity: req.body
    });
});
// GET /api/activities/:id - Get activity by ID
activitiesRouter.get('/:id', (req, res) => {
    res.json({
        message: `Activity ${req.params.id}`,
        activityId: req.params.id
    });
});
export default activitiesRouter;
//# sourceMappingURL=activities.js.map