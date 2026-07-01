import { Clock, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { formatDateParts } from '../../utils/formatDate';
import './EventCard.css';

// Card used to display a single event with a calendar-style date badge.
function EventCard({ event, delay = 0 }) {
  const { title, date, time, location, category, description } = event;
  const { month, day, weekday } = formatDateParts(date);

  return (
    <Reveal as="article" className="event-card" delay={delay}>
      <div className="event-card__date-badge">
        <span className="event-card__month">{month}</span>
        <span className="event-card__day">{day}</span>
        <span className="event-card__weekday">{weekday}</span>
      </div>
      <div className="event-card__body">
        <span className={`event-card__category event-card__category--${category.toLowerCase().replace(/\s+/g, '-')}`}>
          {category}
        </span>
        <h3 className="event-card__title">{title}</h3>
        <p className="event-card__description">{description}</p>
        <div className="event-card__details">
          <span className="event-card__detail">
            <Clock aria-hidden="true" /> {time}
          </span>
          <span className="event-card__detail">
            <MapPin aria-hidden="true" /> {location}
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export default EventCard;
