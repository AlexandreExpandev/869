/**
 * @type Operation
 * @summary Defines the possible calculation operations.
 */
export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

/**
 * @type CalculationRequest
 * @summary Represents the data sent to the backend for a calculation.
 */
export interface CalculationRequest {
  firstNumber: number;
  secondNumber: number;
  operation: Operation;
}

/**
 * @type CalculationResult
 * @summary Represents the result of a calculation received from the backend.
 */
export interface CalculationResult {
  result: number;
}
