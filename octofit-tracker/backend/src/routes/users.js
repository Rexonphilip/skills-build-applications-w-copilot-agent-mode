import { Router } from 'express';
const usersRouter = Router();
// GET /api/users - Get all users
usersRouter.get('/', (req, res) => {
    res.json({
        message: 'Users endpoint',
        users: []
    });
});
// POST /api/users - Create a new user
usersRouter.post('/', (req, res) => {
    res.status(201).json({
        message: 'User created',
        user: req.body
    });
});
// GET /api/users/:id - Get user by ID
usersRouter.get('/:id', (req, res) => {
    res.json({
        message: `User ${req.params.id}`,
        userId: req.params.id
    });
});
export default usersRouter;
//# sourceMappingURL=users.js.map