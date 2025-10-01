import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '@/core/contexts/auth';
import { Button } from '@/core/components/Button';

/**
 * @component RootLayout
 * @summary The main layout for the application, including a header and main content area.
 * @domain core
 * @type layout-component
 * @category layout
 */
export const RootLayout = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b p-4">
        <nav className="container mx-auto flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">
            Calculadora
          </Link>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span>Welcome, {user?.name}</span>
                <Link to="/history">History</Link>
                <Button onClick={logout} variant="outline">
                  Logout
                </Button>
              </>
            ) : (
              <Button asChild>
                <Link to="/auth/login">Login</Link>
              </Button>
            )}
          </div>
        </nav>
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
};
