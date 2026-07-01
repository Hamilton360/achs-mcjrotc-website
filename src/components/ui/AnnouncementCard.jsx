import { Megaphone, AlertCircle, Bell } from 'lucide-react';
import Reveal from './Reveal';
import { formatDate } from '../../utils/formatDate';
import './AnnouncementCard.css';

const CATEGORY_ICONS = {
  News: Megaphone,
  Deadline: AlertCircle,
  Reminder: Bell,
};

// Card used to display a single announcement in a grid or list.
function AnnouncementCard({ announcement, delay = 0 }) {
  const { title, date, category, excerpt, featured } = announcement;
  const Icon = CATEGORY_ICONS[category] || Megaphone;

  return (
    <Reveal
      as="article"
      className={`announcement-card${featured ? ' announcement-card--featured' : ''}`}
      delay={delay}
    >
      <div className="announcement-card__meta">
        <span className={`announcement-card__tag announcement-card__tag--${category.toLowerCase()}`}>
          <Icon aria-hidden="true" />
          {category}
        </span>
        <time dateTime={date} className="announcement-card__date">
          {formatDate(date)}
        </time>
      </div>
      <h3 className="announcement-card__title">{title}</h3>
      <p className="announcement-card__excerpt">{excerpt}</p>
    </Reveal>
  );
}

export default AnnouncementCard;
