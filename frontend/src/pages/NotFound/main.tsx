import { Link } from 'react-router-dom';

/**
 * @page NotFoundPage
 * @summary A page displayed when a route is not found (404).
 * @domain core
 * @type feedback-page
 * @category navigation
 */
export const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl mt-4 mb-8">Page Not Found</p>
      <Link to="/" className="text-primary hover:underline">
        Go back to Home
      </Link>
    </div>
  );
};
