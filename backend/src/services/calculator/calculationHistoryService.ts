import { CalculationResult } from './calculatorService';

// In-memory storage for calculation history (would be replaced with database in production)
const calculationHistory: Record<string, CalculationResult[]> = {};

/**
 * @summary
 * Service for managing calculation history
 */

export interface CalculationHistoryEntry extends CalculationResult {
  id: string;
}

/**
 * Retrieves calculation history for a user
 * @param userId User identifier
 * @returns Array of calculation history entries
 */
export async function getCalculationHistory(userId: string): Promise<CalculationHistoryEntry[]> {
  // In a real application, this would query a database
  return calculationHistory[userId] || [];
}

/**
 * Saves a calculation to the user's history
 * @param userId User identifier
 * @param calculation Calculation data to save
 * @returns Saved calculation entry
 */
export async function saveCalculation(
  userId: string,
  calculation: CalculationResult
): Promise<CalculationHistoryEntry> {
  // Generate a unique ID for the calculation
  const id = generateId();

  // Create the history entry
  const historyEntry: CalculationHistoryEntry = {
    ...calculation,
    id,
  };

  // Initialize user history array if it doesn't exist
  if (!calculationHistory[userId]) {
    calculationHistory[userId] = [];
  }

  // Add to history
  calculationHistory[userId].push(historyEntry);

  return historyEntry;
}

/**
 * Generates a simple unique ID
 * In a production environment, use a more robust ID generation method
 */
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}
