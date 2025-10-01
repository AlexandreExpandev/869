import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

/**
 * @summary
 * Creates a middleware function that validates request body against a Zod schema
 */
export function validationMiddleware(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const validationResult = schema.safeParse(req.body);

      if (!validationResult.success) {
        res.status(400).json({
          success: false,
          error: {
            message: 'Validation failed',
            details: validationResult.error.format(),
            code: 'VALIDATION_ERROR',
          },
          timestamp: new Date().toISOString(),
        });
        return;
      }

      // Replace request body with validated data
      req.body = validationResult.data;
      next();
    } catch (error) {
      next(error);
    }
  };
}
