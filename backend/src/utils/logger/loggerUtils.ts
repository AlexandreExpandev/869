/**
 * @summary
 * Logger utility for consistent application logging
 */

import { config } from '../../config';

// Simple logger implementation
// In a production app, this would be replaced with a more robust solution like winston
export const logger = {
  info: (message: string, data?: any) => {
    if (shouldLog('info')) {
      console.log(
        JSON.stringify({
          level: 'info',
          message,
          data,
          timestamp: new Date().toISOString(),
        })
      );
    }
  },

  warn: (message: string, data?: any) => {
    if (shouldLog('warn')) {
      console.warn(
        JSON.stringify({
          level: 'warn',
          message,
          data,
          timestamp: new Date().toISOString(),
        })
      );
    }
  },

  error: (message: string, data?: any) => {
    if (shouldLog('error')) {
      console.error(
        JSON.stringify({
          level: 'error',
          message,
          data,
          timestamp: new Date().toISOString(),
        })
      );
    }
  },

  debug: (message: string, data?: any) => {
    if (shouldLog('debug')) {
      console.debug(
        JSON.stringify({
          level: 'debug',
          message,
          data,
          timestamp: new Date().toISOString(),
        })
      );
    }
  },
};

// Log level hierarchy
const logLevels = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

// Determine if a message at the given level should be logged
function shouldLog(level: keyof typeof logLevels): boolean {
  const configLevel = config.logging.level as keyof typeof logLevels;
  return logLevels[level] <= logLevels[configLevel];
}
