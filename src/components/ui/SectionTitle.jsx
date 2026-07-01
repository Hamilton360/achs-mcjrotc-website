import Reveal from './Reveal';
import './SectionTitle.css';

/**
 * Standard heading block used at the top of most page sections:
 * an eyebrow kicker, a large title, and an optional supporting paragraph.
 */
function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <Reveal className={`section-title section-title--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </Reveal>
  );
}

export default SectionTitle;
