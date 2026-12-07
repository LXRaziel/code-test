import { Router, Request, Response } from 'express';
import healthController from '../controllers/health';
import usersController from '../controllers/users';

const router = Router();

router.get('/health', healthController.getHealth);

// User routes
router.get('/api/users', usersController.getUsers);
router.get('/api/users/:id', usersController.getUserById);

export default router;
