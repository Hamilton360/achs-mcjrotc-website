import { ArrowUpRight } from 'lucide-react';
import { iconMap } from '../../utils/iconMap';
import Reveal from './Reveal';
import './DashboardCard.css';

/**
 * Card used inside the S-5 Control Center staff dashboard mockup.
 * `stat` is an optional headline number (e.g. "6 Drafts"), `actionLabel`
 * is a non-functional UI affordance since Version 1 has no backend.
 */
function DashboardCard({ icon, title, description, stat, actionLabel = 'Open', delay = 0 }) {
  const Icon = iconMap[icon] || iconMap.LayoutDashboard;

  return (
    <Reveal className="dashboard-card" delay={delay}>
      <div className="dashboard-card__header">
        <span className="dashboard-card__icon">
          <Icon aria-hidden="true" />
        </span>
        {stat && <span className="dashboard-card__stat">{stat}</span>}
      </div>
      <h3 className="dashboard-card__title">{title}</h3>
      <p className="dashboard-card__description">{description}</p>
      <button type="button" className="dashboard-card__action">
        {actionLabel}
        <ArrowUpRight aria-hidden="true" />
      </button>
    </Reveal>
  );
}

export default DashboardCard;
