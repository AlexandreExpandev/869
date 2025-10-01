/**
 * @summary
 * Common Zod validation schemas and utilities
 */

import { z } from 'zod';

// Common validation schemas
export const zString = z.string().min(1, 'Field is required');
export const zNullableString = z.string().nullable();
export const zNumber = z.number();
export const zPositiveNumber = z.number().positive('Must be a positive number');
export const zNonNegativeNumber = z.number().min(0, 'Must be zero or positive');
export const zBoolean = z.boolean();
export const zDate = z.date();
export const zDateString = z
  .string()
  .refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid date format' });

// Calculator specific validations
export const zCalculatorOperation = z.enum(['add', 'subtract', 'multiply', 'divide']);

export const zCalculationRequest = z.object({
  firstNumber: zNumber,
  secondNumber: zNumber,
  operation: zCalculatorOperation,
});

export const zCalculationResult = zCalculationRequest.extend({
  result: zNumber,
  timestamp: zDateString,
});

export const zCalculationHistoryEntry = zCalculationResult.extend({
  id: zString,
});
