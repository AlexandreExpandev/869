import { Operation } from '@/domain/calculator/types';

/**
 * @type CalculationHistoryItem
 * @summary Represents a single entry in the user's calculation history.
 */
export interface CalculationHistoryItem {
  id: string;
  userId: string;
  firstNumber: number;
  secondNumber: number;
  operation: Operation;
  result: number;
  createdAt: string;
}

/**
 * @type SaveCalculationPayload
 * @summary Represents the data sent to save a calculation to the history.
 */
export type SaveCalculationPayload = Omit<CalculationHistoryItem, 'id' | 'userId' | 'createdAt'>;
