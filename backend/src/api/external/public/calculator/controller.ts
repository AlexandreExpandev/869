import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { calculate } from '../../../../services/calculator/calculatorService';
import { errorResponse, successResponse } from '../../../../utils/response/responseUtils';

/**
 * @summary
 * Handles calculation requests and returns the result
 */
export async function postHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Validate request body
    const calculationSchema = z.object({
      firstNumber: z.number(),
      secondNumber: z.number(),
      operation: z.enum(['add', 'subtract', 'multiply', 'divide']),
    });

    const validationResult = calculationSchema.safeParse(req.body);

    if (!validationResult.success) {
      res.status(400).json(errorResponse('Invalid request parameters'));
      return;
    }

    const { firstNumber, secondNumber, operation } = validationResult.data;

    // Perform calculation
    const result = calculate({
      firstNumber,
      secondNumber,
      operation,
    });

    // Return result
    res.json(successResponse(result));
  } catch (error: any) {
    if (error.message === 'divisionByZero') {
      res.status(400).json(errorResponse('Division by zero is not allowed'));
    } else {
      next(error);
    }
  }
}
