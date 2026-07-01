import { ImageOff } from 'lucide-react';
import './PlaceholderImage.css';

/**
 * Renders a styled stand-in graphic wherever a real photo will eventually go.
 * Using CSS gradients instead of external image URLs keeps the site fully
 * self-contained and avoids broken-image states when real photography
 * has not been supplied yet.
 */
function PlaceholderImage({
  label,
  icon: Icon = ImageOff,
  colorway = 'scarlet',
  ratio = '4 / 3',
  className = '',
}) {
  return (
    <div
      className={`placeholder-img placeholder-img--${colorway} ${className}`.trim()}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={label || 'Placeholder image'}
    >
      <div className="placeholder-img__pattern" aria-hidden="true" />
      <div className="placeholder-img__content">
        <Icon className="placeholder-img__icon" aria-hidden="true" />
        {label && <span className="placeholder-img__label">{label}</span>}
      </div>
    </div>
  );
}

export default PlaceholderImage;
