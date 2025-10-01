import { get, post } from '@/core/lib/api';
import { CalculationHistoryItem, SaveCalculationPayload } from '../types';

/**
 * @service historyService
 * @summary Provides methods for interacting with the calculation history API.
 * @domain history
 * @type api-service
 */
export const historyService = {
  /**
   * @summary Fetches the calculation history for the current user.
   * @returns {Promise<CalculationHistoryItem[]>} A list of history items.
   */
  getHistory: async (): Promise<CalculationHistoryItem[]> => {
    const response = await get<CalculationHistoryItem[]>('/internal/calculation-history');
    return response.data;
  },

  /**
   * @summary Saves a new calculation to the user's history.
   * @param {SaveCalculationPayload} payload - The calculation data to save.
   * @returns {Promise<CalculationHistoryItem>} The saved history item.
   */
  saveCalculation: async (payload: SaveCalculationPayload): Promise<CalculationHistoryItem> => {
    const response = await post<CalculationHistoryItem>('/internal/calculation-history', payload);
    return response.data;
  },
};
