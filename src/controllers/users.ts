import { Request, Response } from 'express';
import { User } from '../types/user';

const users: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
  { id: 3, name: 'Carol Williams', email: 'carol@example.com' },
];

const usersController = {
  getUsers: (_req: Request, res: Response) => {
    res.status(200).json(users);
  },

  getUserById: (req: Request, res: Response) => {
    const id = parseInt(String(req.params.id), 10);
    const user = users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.status(200).json(user);
  },
};

export default usersController;
