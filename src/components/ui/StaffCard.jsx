import { CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import './StaffCard.css';

/**
 * Reusable profile card for both instructors (with bio + credentials) and
 * cadet chain-of-command members (with position + responsibilities).
 */
function StaffCard({
  name,
  role,
  rank,
  initials,
  bio,
  responsibilities,
  credentials,
  delay = 0,
}) {
  return (
    <Reveal as="article" className="staff-card" delay={delay}>
      <div className="staff-card__photo" aria-hidden="true">
        <span>{initials || name.charAt(0)}</span>
      </div>
      <div className="staff-card__body">
        {rank && <span className="staff-card__rank">{rank}</span>}
        <h3 className="staff-card__name">{name}</h3>
        {role && <p className="staff-card__role">{role}</p>}
        {bio && <p className="staff-card__bio">{bio}</p>}
        {responsibilities && <p className="staff-card__bio">{responsibilities}</p>}
        {credentials && credentials.length > 0 && (
          <ul className="staff-card__credentials">
            {credentials.map((item) => (
              <li key={item}>
                <CheckCircle2 aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}

export default StaffCard;
