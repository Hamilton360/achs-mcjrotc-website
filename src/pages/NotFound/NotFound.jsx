import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './NotFound.css';

function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <section className="not-found">
      <div className="container not-found__content">
        <Compass aria-hidden="true" />
        <span className="eyebrow">Error 404</span>
        <h1>Off Course</h1>
        <p>The page you're looking for has moved, been renamed, or doesn't exist.</p>
        <Link to="/" className="btn btn-primary">
          Return to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
