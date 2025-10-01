import { QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';
import { AuthProvider } from '@/core/contexts/auth';
import { queryClient } from '@/core/lib/queryClient';
import { ThemeProvider } from '@/core/contexts/theme';

/**
 * @component AppProviders
 * @summary A component that wraps the entire application with necessary context providers.
 * @param {object} props - The component props.
 * @param {ReactNode} props.children - The child components to be rendered within the providers.
 * @type layout-component
 * @category layout
 */
export const AppProviders = ({ children }: { children: ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <AuthProvider>{children}</AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};
