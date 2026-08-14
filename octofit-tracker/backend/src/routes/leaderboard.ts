import { Router } from 'express';
import type { Request, Response } from 'express';

const leaderboardRouter = Router();

// GET /api/leaderboard - Get global leaderboard
leaderboardRouter.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: 'Global leaderboard',
    leaderboard: [],
    rankings: []
  });
});

// GET /api/leaderboard/team/:teamId - Get team leaderboard
leaderboardRouter.get('/team/:teamId', (req: Request, res: Response) => {
  res.json({ 
    message: `Team leaderboard for ${req.params.teamId}`,
    teamId: req.params.teamId,
    rankings: []
  });
});

export default leaderboardRouter;
