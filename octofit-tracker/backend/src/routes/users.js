import { Router } from 'express';
import User from '../models/user.js';
const usersRouter = Router();
// GET /api/users - Get all users
usersRouter.get('/', async (req, res) => {
    try {
        const users = await User.find().populate('team', 'name city').sort({ points: -1 });
        res.json({ message: 'Users fetched successfully', count: users.length, users });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to fetch users', error });
    }
});
// POST /api/users - Create a new user
usersRouter.post('/', async (req, res) => {
    try {
        const user = await User.create(req.body);
        const populatedUser = await user.populate('team', 'name city');
        res.status(201).json({ message: 'User created', user: populatedUser });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to create user', error });
    }
});
// GET /api/users/:id - Get user by ID
usersRouter.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).populate('team', 'name city');
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        res.json({ message: 'User fetched successfully', user });
    }
    catch (error) {
        res.status(400).json({ message: 'Failed to fetch user', error });
    }
});
export default usersRouter;
//# sourceMappingURL=users.js.map