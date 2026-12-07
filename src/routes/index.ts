import { Router, Request, Response } from 'express';
import healthController from '../controllers/health';

const router = Router();

router.get('/health', healthController.getHealth);

export default router;
