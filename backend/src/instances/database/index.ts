/**
 * @summary
 * Database connection instance
 *
 * This is a placeholder for a real database connection.
 * In a production application, this would be replaced with
 * an actual database client like SQL Server, MongoDB, etc.
 */

import { config } from '../../config';
import { logger } from '../../utils/logger/loggerUtils';

// Singleton database connection instance
class DatabaseConnection {
  private static instance: DatabaseConnection;
  private isConnected: boolean = false;

  private constructor() {
    // Initialize connection
    this.connect();
  }

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  private async connect(): Promise<void> {
    try {
      // In a real application, this would establish a database connection
      logger.info('Connecting to database', { host: config.database.host });

      // Simulate connection
      this.isConnected = true;

      logger.info('Database connection established');
    } catch (error) {
      logger.error('Failed to connect to database', { error });
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    if (this.isConnected) {
      // In a real application, this would close the database connection
      logger.info('Disconnecting from database');

      // Simulate disconnection
      this.isConnected = false;

      logger.info('Database connection closed');
    }
  }

  public isConnectedToDatabase(): boolean {
    return this.isConnected;
  }
}

// Export the database instance
export const database = DatabaseConnection.getInstance();

// Ensure proper cleanup on application shutdown
process.on('SIGINT', async () => {
  await database.disconnect();
  process.exit(0);
});
