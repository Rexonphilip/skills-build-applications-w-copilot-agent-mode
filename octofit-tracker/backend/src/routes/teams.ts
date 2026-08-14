import { Router } from 'express';
import type { Request, Response } from 'express';

const teamsRouter = Router();

// GET /api/teams - Get all teams
teamsRouter.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: 'Teams endpoint',
    teams: []
  });
});

// POST /api/teams - Create a new team
teamsRouter.post('/', (req: Request, res: Response) => {
  res.status(201).json({ 
    message: 'Team created',
    team: req.body
  });
});

// GET /api/teams/:id - Get team by ID
teamsRouter.get('/:id', (req: Request, res: Response) => {
  res.json({ 
    message: `Team ${req.params.id}`,
    teamId: req.params.id
  });
});

export default teamsRouter;
