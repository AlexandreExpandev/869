import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import {
  getCalculationHistory,
  saveCalculation,
} from '../../../services/calculator/calculationHistoryService';
import { errorResponse, successResponse } from '../../../utils/response/responseUtils';

/**
 * @summary
 * Retrieves calculation history for the authenticated user
 */
export async function getHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json(errorResponse('User not authenticated'));
      return;
    }

    const history = await getCalculationHistory(userId);
    res.json(successResponse(history));
  } catch (error) {
    next(error);
  }
}

/**
 * @summary
 * Saves a calculation to the user's history
 */
export async function postHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json(errorResponse('User not authenticated'));
      return;
    }

    // Validate request body
    const calculationSchema = z.object({
      firstNumber: z.number(),
      secondNumber: z.number(),
      operation: z.enum(['add', 'subtract', 'multiply', 'divide']),
      result: z.number(),
    });

    const validationResult = calculationSchema.safeParse(req.body);

    if (!validationResult.success) {
      res.status(400).json(errorResponse('Invalid calculation data'));
      return;
    }

    const calculationData = validationResult.data;

    // Save calculation to history
    const savedCalculation = await saveCalculation(userId, calculationData);
    res.status(201).json(successResponse(savedCalculation));
  } catch (error) {
    next(error);
  }
}
