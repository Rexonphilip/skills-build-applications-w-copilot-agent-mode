import { Router } from 'express';
import Team from '../models/team.js';
const teamsRouter = Router();
// GET /api/teams - Get all teams
teamsRouter.get('/', async (req, res) => {
    try {
        const teams = await Team.find().sort({ totalPoints: -1, name: 1 });
        res.json({ message: 'Teams fetched successfully', count: teams.length, teams });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch teams', error });
    }
});
// POST /api/teams - Create a new team
teamsRouter.post('/', async (req, res) => {
    try {
        const team = await Team.create(req.body);
        res.status(201).json({ message: 'Team created', team });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to create team', error });
    }
});
// GET /api/teams/:id - Get team by ID
teamsRouter.get('/:id', async (req, res) => {
    try {
        const team = await Team.findById(req.params.id);
        if (!team) {
            res.status(404).json({ message: 'Team not found' });
            return;
        }
        res.json({ message: 'Team fetched successfully', team });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to fetch team', error });
    }
});
export default teamsRouter;
//# sourceMappingURL=teams.js.map