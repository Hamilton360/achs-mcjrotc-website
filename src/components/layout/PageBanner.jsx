import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageBanner.css';

// Compact hero banner used at the top of every interior (non-home) page.
function PageBanner({ title, subtitle, crumb }) {
  return (
    <section className="page-banner">
      <div className="page-banner__pattern" aria-hidden="true" />
      <div className="container page-banner__content">
        <nav className="page-banner__breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight aria-hidden="true" />
          <span aria-current="page">{crumb || title}</span>
        </nav>
        <h1 className="page-banner__title">{title}</h1>
        {subtitle && <p className="page-banner__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageBanner;
