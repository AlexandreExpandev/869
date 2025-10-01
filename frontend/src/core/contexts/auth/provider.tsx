import { ReactNode, useCallback, useEffect, useState } from 'react';
import { AuthContext } from './context';
import { User } from '@/domain/auth/types';
import { authService } from '@/domain/auth/services/authService';

/**
 * @component AuthProvider
 * @summary Provides authentication context to the application.
 * @domain core
 * @type context-provider
 * @category authentication
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuthStatus = useCallback(async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      if (token) {
        // In a real app, you'd validate the token with the backend
        const currentUser = await authService.getProfile();
        setUser(currentUser);
      }
    } catch (error) {
      setUser(null);
      localStorage.removeItem('authToken');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  const login = async (email: string, password: string): Promise<User> => {
    const { user, token } = await authService.login(email, password);
    localStorage.setItem('authToken', token);
    setUser(user);
    return user;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    localStorage.removeItem('authToken');
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
