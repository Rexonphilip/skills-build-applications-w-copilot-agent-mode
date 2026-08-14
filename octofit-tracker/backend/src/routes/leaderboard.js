import { Router } from 'express';
import Leaderboard from '../models/leaderboard.js';
const leaderboardRouter = Router();
// GET /api/leaderboard - Get global leaderboard
leaderboardRouter.get('/', async (req, res) => {
    try {
        const rankings = await Leaderboard.find()
            .populate('user', 'fullName email')
            .populate('team', 'name city')
            .sort({ rank: 1, points: -1 });
        res.json({ message: 'Global leaderboard', count: rankings.length, rankings });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch leaderboard', error });
    }
});
// GET /api/leaderboard/team/:teamId - Get team leaderboard
leaderboardRouter.get('/team/:teamId', async (req, res) => {
    try {
        const rankings = await Leaderboard.find()
            .where('team')
            .equals(req.params.teamId)
            .populate('user', 'fullName email')
            .populate('team', 'name city')
            .sort({ rank: 1, points: -1 });
        res.json({
            message: `Team leaderboard for ${req.params.teamId}`,
            teamId: req.params.teamId,
            count: rankings.length,
            rankings,
        });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to fetch team leaderboard', error });
    }
});
export default leaderboardRouter;
//# sourceMappingURL=leaderboard.js.map