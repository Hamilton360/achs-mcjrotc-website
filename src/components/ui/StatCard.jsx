import { iconMap } from '../../utils/iconMap';
import Reveal from './Reveal';
import './StatCard.css';

// Displays a single highlighted statistic with an icon, e.g. "120+ Cadets Enrolled".
function StatCard({ value, label, icon, delay = 0 }) {
  const Icon = iconMap[icon] || iconMap.Star;

  return (
    <Reveal className="stat-card" delay={delay}>
      <Icon className="stat-card__icon" aria-hidden="true" />
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </Reveal>
  );
}

export default StatCard;
