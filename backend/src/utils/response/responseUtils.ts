/**
 * @summary
 * Utility functions for standardized API responses
 */

/**
 * Creates a success response object
 * @param data Response data
 * @param metadata Optional metadata
 */
export function successResponse<T>(data: T, metadata?: Record<string, any>) {
  return {
    success: true,
    data,
    metadata: {
      ...metadata,
      timestamp: new Date().toISOString(),
    },
  };
}

/**
 * Creates an error response object
 * @param message Error message
 * @param code Error code
 * @param details Additional error details
 */
export function errorResponse(message: string, code?: string, details?: any) {
  return {
    success: false,
    error: {
      message,
      code: code || 'ERROR',
      details,
    },
    timestamp: new Date().toISOString(),
  };
}

/**
 * Creates a paginated response object
 * @param data Array of items
 * @param page Current page number
 * @param pageSize Items per page
 * @param total Total number of items
 */
export function paginatedResponse<T>(data: T[], page: number, pageSize: number, total: number) {
  return {
    success: true,
    data,
    metadata: {
      page,
      pageSize,
      total,
      pageCount: Math.ceil(total / pageSize),
      hasNext: page * pageSize < total,
      hasPrevious: page > 1,
      timestamp: new Date().toISOString(),
    },
  };
}
