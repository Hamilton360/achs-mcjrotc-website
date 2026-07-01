import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import './CTASection.css';

/**
 * Full-width call-to-action banner. Used to drive visitors toward joining,
 * contacting the unit, or another primary action.
 */
function CTASection({
  eyebrow,
  title,
  subtitle,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
  variant = 'scarlet',
}) {
  return (
    <section className={`cta cta--${variant}`}>
      <div className="container cta__inner">
        <Reveal className="cta__copy">
          {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
          <h2 className="cta__title">{title}</h2>
          {subtitle && <p className="cta__subtitle">{subtitle}</p>}
        </Reveal>
        <Reveal className="cta__actions" delay={100}>
          {primaryLabel && (
            <Link to={primaryTo} className="btn btn-gold">
              {primaryLabel}
            </Link>
          )}
          {secondaryLabel && (
            <Link to={secondaryTo} className="btn btn-outline">
              {secondaryLabel}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export default CTASection;
