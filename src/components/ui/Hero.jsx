import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

/**
 * Full-width homepage hero banner. Built with layered CSS gradients and a
 * subtle diagonal pattern (instead of a photograph) so the hero renders
 * consistently without depending on external image assets.
 */
function Hero({ eyebrow, title, subtitle, primaryCta, secondaryCta }) {
  return (
    <section className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__stripe" />
        <div className="hero__glow" />
      </div>

      <div className="container hero__content">
        {eyebrow && <span className="hero__eyebrow">{eyebrow}</span>}
        <h1 className="hero__title">{title}</h1>
        {subtitle && <p className="hero__subtitle">{subtitle}</p>}

        <div className="hero__actions">
          {primaryCta && (
            <Link to={primaryCta.to} className="btn btn-gold">
              {primaryCta.label}
            </Link>
          )}
          {secondaryCta && (
            <Link to={secondaryCta.to} className="btn btn-outline">
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>

      <a href="#main-content" className="hero__scroll-cue" aria-label="Scroll to main content">
        <ChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}

export default Hero;
