import './LoadingSpinner.css';

// Simple branded loading indicator used for route-level Suspense fallbacks
// and any simulated data-loading states across the site.
function LoadingSpinner({ label = 'Loading...', fullPage = false }) {
  return (
    <div className={`loading-spinner${fullPage ? ' loading-spinner--full-page' : ''}`} role="status">
      <span className="loading-spinner__ring" aria-hidden="true" />
      <span className="loading-spinner__label">{label}</span>
    </div>
  );
}

export default LoadingSpinner;
