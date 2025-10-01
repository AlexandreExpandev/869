import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger/loggerUtils';

/**
 * @summary
 * Global error handling middleware
 */
export function errorMiddleware(err: any, req: Request, res: Response, next: NextFunction): void {
  // Log the error
  logger.error('Error occurred', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  // Determine status code
  const statusCode = err.statusCode || 500;

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      message: statusCode === 500 ? 'Internal server error' : err.message,
      code: err.code || 'INTERNAL_ERROR',
    },
    timestamp: new Date().toISOString(),
  });
}
