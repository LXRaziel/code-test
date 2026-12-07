import { Request, Response, NextFunction } from 'express';

export const notFoundHandler = (_req: Request, _res: Response, next: NextFunction) => {
  const error = new Error('Not Found');
  next(error);
};

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
};

export const normalizePort = (val: string): number | string | boolean => {
  const port = parseInt(val, 10);
  if (isNaN(port)) return val;
  if (port >= 0) return port;
  return false;
};

export const onError = (error: NodeJS.ErrnoException & { port?: string | number }) => {
  if (error.syscall !== 'listen') throw error;
  const bind = typeof error.port === 'string' ? 'Pipe ' + error.port : 'Port ' + error.port;
  switch (error.code) {
    case 'EACCES':
      console.error(bind + ' requires elevated privileges');
      process.exit(1);
    case 'EADDRINUSE':
      console.error(bind + ' is already in use');
      process.exit(1);
    default:
      throw error;
  }
};

export const onListening = () => {
  console.log('Server is listening');
};
