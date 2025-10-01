import { Outlet } from 'react-router-dom';

/**
 * @component AuthLayout
 * @summary A layout for authentication-related pages like login and register.
 * @domain core
 * @type layout-component
 * @category layout
 */
export const AuthLayout = () => {
  return (
    <main className="flex items-center justify-center min-h-screen bg-secondary">
      <Outlet />
    </main>
  );
};
