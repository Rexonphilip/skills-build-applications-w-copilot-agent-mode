import { Router } from 'express';
import Activity from '../models/activity.js';
const activitiesRouter = Router();
// GET /api/activities - Get all activities
activitiesRouter.get('/', async (req, res) => {
    try {
        const activities = await Activity.find()
            .populate('user', 'fullName email')
            .populate('team', 'name city')
            .sort({ performedAt: -1 });
        res.json({ message: 'Activities fetched successfully', count: activities.length, activities });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch activities', error });
    }
});
// POST /api/activities - Log a new activity
activitiesRouter.post('/', async (req, res) => {
    try {
        const activity = await Activity.create(req.body);
        await activity.populate([{ path: 'user', select: 'fullName email' }, { path: 'team', select: 'name city' }]);
        res.status(201).json({ message: 'Activity logged', activity });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to log activity', error });
    }
});
// GET /api/activities/:id - Get activity by ID
activitiesRouter.get('/:id', async (req, res) => {
    try {
        const activity = await Activity.findById(req.params.id)
            .populate('user', 'fullName email')
            .populate('team', 'name city');
        if (!activity) {
            res.status(404).json({ message: 'Activity not found' });
            return;
        }
        res.json({ message: 'Activity fetched successfully', activity });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to fetch activity', error });
    }
});
export default activitiesRouter;
//# sourceMappingURL=activities.js.map