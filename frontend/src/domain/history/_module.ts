/**
 * @module history
 * @summary Manages fetching and saving calculation history for authenticated users.
 * @domain functional
 * @dependencies @/core/lib/api
 * @version 1.0.0
 */

// Domain public exports - Services
export * from './services/historyService';

// Domain public exports - Types
export * from './types';

export const moduleMetadata = {
  name: 'history',
  domain: 'functional',
  version: '1.0.0',
  publicServices: ['historyService'],
  dependencies: {
    internal: ['@/core/lib/api'],
    external: [],
  },
} as const;
