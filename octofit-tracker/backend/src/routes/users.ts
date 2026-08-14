import { Router } from 'express';
import type { Request, Response } from 'express';

const usersRouter = Router();

// GET /api/users - Get all users
usersRouter.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: 'Users endpoint',
    users: []
  });
});

// POST /api/users - Create a new user
usersRouter.post('/', (req: Request, res: Response) => {
  res.status(201).json({ 
    message: 'User created',
    user: req.body
  });
});

// GET /api/users/:id - Get user by ID
usersRouter.get('/:id', (req: Request, res: Response) => {
  res.json({ 
    message: `User ${req.params.id}`,
    userId: req.params.id
  });
});

export default usersRouter;
