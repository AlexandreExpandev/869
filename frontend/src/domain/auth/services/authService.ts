import { post } from '@/core/lib/api';
import { User } from '../types';

/**
 * @service authService
 * @summary Provides methods for user authentication.
 * @domain auth
 * @type api-service
 */
export const authService = {
  /**
   * @summary Logs in a user.
   * @param {string} email - The user's email.
   * @param {string} password - The user's password.
   * @returns {Promise<{ user: User; token: string }>} The user object and auth token.
   */
  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    // This is a mock implementation.
    // In a real app, this would make a POST request to '/auth/login'.
    console.log('Logging in with', email, password);
    if (email === 'user@example.com' && password === 'password') {
      const mockUser: User = { id: '1', name: 'Test User', email };
      const mockToken = 'fake-jwt-token';
      return Promise.resolve({ user: mockUser, token: mockToken });
    } else {
      return Promise.reject(new Error('Invalid credentials'));
    }
  },

  /**
   * @summary Logs out the current user.
   */
  logout: (): void => {
    // In a real app, you might want to invalidate the token on the server.
    console.log('Logging out');
  },

  /**
   * @summary Fetches the current user's profile.
   * @returns {Promise<User>} The current user's profile.
   */
  getProfile: async (): Promise<User> => {
    // This is a mock implementation.
    // In a real app, this would make a GET request to '/auth/me'.
    const token = localStorage.getItem('authToken');
    if (token === 'fake-jwt-token') {
      return Promise.resolve({ id: '1', name: 'Test User', email: 'user@example.com' });
    }
    return Promise.reject(new Error('Not authenticated'));
  },
};
