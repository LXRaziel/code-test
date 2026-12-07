import express, { Application, Request, Response, NextFunction } from 'express';
import indexRoutes from './routes/index';
import { errorHandler, notFoundHandler } from './middleware';

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/', indexRoutes);

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

export default app;
