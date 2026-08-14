import { Router } from 'express';
import type { Request, Response } from 'express';

const activitiesRouter = Router();

// GET /api/activities - Get all activities
activitiesRouter.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: 'Activities endpoint',
    activities: []
  });
});

// POST /api/activities - Log a new activity
activitiesRouter.post('/', (req: Request, res: Response) => {
  res.status(201).json({ 
    message: 'Activity logged',
    activity: req.body
  });
});

// GET /api/activities/:id - Get activity by ID
activitiesRouter.get('/:id', (req: Request, res: Response) => {
  res.json({ 
    message: `Activity ${req.params.id}`,
    activityId: req.params.id
  });
});

export default activitiesRouter;
