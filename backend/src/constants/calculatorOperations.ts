/**
 * @summary
 * Calculator operation constants
 */

export const CALCULATOR_OPERATIONS = {
  ADD: 'add',
  SUBTRACT: 'subtract',
  MULTIPLY: 'multiply',
  DIVIDE: 'divide',
} as const;

export type CalculatorOperation =
  (typeof CALCULATOR_OPERATIONS)[keyof typeof CALCULATOR_OPERATIONS];

export const OPERATION_SYMBOLS = {
  [CALCULATOR_OPERATIONS.ADD]: '+',
  [CALCULATOR_OPERATIONS.SUBTRACT]: '-',
  [CALCULATOR_OPERATIONS.MULTIPLY]: '×',
  [CALCULATOR_OPERATIONS.DIVIDE]: '÷',
};

export const OPERATION_DESCRIPTIONS = {
  [CALCULATOR_OPERATIONS.ADD]: 'Addition',
  [CALCULATOR_OPERATIONS.SUBTRACT]: 'Subtraction',
  [CALCULATOR_OPERATIONS.MULTIPLY]: 'Multiplication',
  [CALCULATOR_OPERATIONS.DIVIDE]: 'Division',
};
