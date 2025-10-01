/**
 * @summary
 * Global type definitions
 */

// User type definition
export interface User {
  id: string;
  username: string;
  email: string;
}

// Error type definition
export interface AppError extends Error {
  statusCode?: number;
  code?: string;
  details?: any;
}

// API response types
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  metadata?: {
    timestamp: string;
    [key: string]: any;
  };
}

export interface ApiErrorResponse {
  success: false;
  error: {
    message: string;
    code: string;
    details?: any;
  };
  timestamp: string;
}

export interface ApiPaginatedResponse<T> {
  success: true;
  data: T[];
  metadata: {
    page: number;
    pageSize: number;
    total: number;
    pageCount: number;
    hasNext: boolean;
    hasPrevious: boolean;
    timestamp: string;
  };
}

// Calculator types
export type CalculatorOperation = 'add' | 'subtract' | 'multiply' | 'divide';

export interface CalculationRequest {
  firstNumber: number;
  secondNumber: number;
  operation: CalculatorOperation;
}

export interface CalculationResponse {
  firstNumber: number;
  secondNumber: number;
  operation: CalculatorOperation;
  result: number;
  timestamp: string;
}
