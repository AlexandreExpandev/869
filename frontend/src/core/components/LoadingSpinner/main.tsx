/**
 * @component LoadingSpinner
 * @summary A simple loading spinner component.
 * @domain core
 * @type ui-component
 * @category feedback
 */
export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
    </div>
  );
};
