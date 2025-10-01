/**
 * @module calculator
 * @summary Handles the core calculation logic by communicating with the backend.
 * @domain functional
 * @dependencies @/core/lib/api
 * @version 1.0.0
 */

// Domain public exports - Services
export * from './services/calculatorService';

// Domain public exports - Types
export * from './types';

export const moduleMetadata = {
  name: 'calculator',
  domain: 'functional',
  version: '1.0.0',
  publicServices: ['calculatorService'],
  dependencies: {
    internal: ['@/core/lib/api'],
    external: [],
  },
} as const;
