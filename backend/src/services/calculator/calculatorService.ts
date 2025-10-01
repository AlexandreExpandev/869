/**
 * @summary
 * Service for performing calculator operations
 */

export interface CalculationParams {
  firstNumber: number;
  secondNumber: number;
  operation: 'add' | 'subtract' | 'multiply' | 'divide';
}

export interface CalculationResult {
  firstNumber: number;
  secondNumber: number;
  operation: string;
  result: number;
  timestamp: string;
}

/**
 * Performs a calculation based on the provided parameters
 * @param params Calculation parameters
 * @returns Calculation result
 */
export function calculate(params: CalculationParams): CalculationResult {
  const { firstNumber, secondNumber, operation } = params;
  let result: number;

  switch (operation) {
    case 'add':
      result = add(firstNumber, secondNumber);
      break;
    case 'subtract':
      result = subtract(firstNumber, secondNumber);
      break;
    case 'multiply':
      result = multiply(firstNumber, secondNumber);
      break;
    case 'divide':
      result = divide(firstNumber, secondNumber);
      break;
    default:
      throw new Error('invalidOperation');
  }

  return {
    firstNumber,
    secondNumber,
    operation,
    result,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Adds two numbers
 */
export function add(a: number, b: number): number {
  return a + b;
}

/**
 * Subtracts the second number from the first
 */
export function subtract(a: number, b: number): number {
  return a - b;
}

/**
 * Multiplies two numbers
 */
export function multiply(a: number, b: number): number {
  return a * b;
}

/**
 * Divides the first number by the second
 * @throws Error if second number is zero
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('divisionByZero');
  }
  return a / b;
}
