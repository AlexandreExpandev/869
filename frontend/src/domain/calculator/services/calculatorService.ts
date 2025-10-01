import { post } from '@/core/lib/api';
import { CalculationRequest, CalculationResult } from '../types';

/**
 * @service calculatorService
 * @summary Provides methods for performing calculations via the backend API.
 * @domain calculator
 * @type api-service
 */
export const calculatorService = {
  /**
   * @summary Sends a calculation request to the backend.
   * @param {CalculationRequest} data - The calculation data.
   * @returns {Promise<CalculationResult>} The result of the calculation.
   */
  calculate: async (data: CalculationRequest): Promise<CalculationResult> => {
    const response = await post<number>('/external/calculator/calculate', data);
    return { result: response.data };
  },
};
