import { useContext } from 'react';
import { ThemeProviderContext } from './context';

/**
 * @hook useTheme
 * @summary Custom hook to access the theme context.
 * @domain core
 * @type utility-hook
 * @category ui
 */
export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};
