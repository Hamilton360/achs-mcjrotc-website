import { useMemo, useState } from 'react';
import { AlertCircle, Bell, Megaphone } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import AnnouncementCard from '../../components/ui/AnnouncementCard';
import Reveal from '../../components/ui/Reveal';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { announcements } from '../../data/announcements';
import { formatDate } from '../../utils/formatDate';
import './Announcements.css';

const filters = [
  { id: 'all', label: 'All', icon: Megaphone },
  { id: 'News', label: 'News', icon: Megaphone },
  { id: 'Reminder', label: 'Reminders', icon: Bell },
  { id: 'Deadline', label: 'Deadlines', icon: AlertCircle },
];

function Announcements() {
  useDocumentTitle('Announcements');
  const [activeFilter, setActiveFilter] = useState('all');

  const featured = useMemo(() => announcements.filter((item) => item.featured), []);

  const filtered = useMemo(
    () => (activeFilter === 'all' ? announcements : announcements.filter((item) => item.category === activeFilter)),
    [activeFilter]
  );

  const reminders = useMemo(() => announcements.filter((item) => item.category === 'Reminder'), []);
  const deadlines = useMemo(() => announcements.filter((item) => item.category === 'Deadline'), []);

  return (
    <>
      <PageBanner
        title="Announcements"
        subtitle="Stay up to date with the latest unit news, reminders, and important deadlines."
      />

      {/* ---------- Featured Announcements ---------- */}
      {featured.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionTitle eyebrow="Don't Miss This" title="Featured Announcements" align="left" />
            <div className="grid grid--2">
              {featured.map((announcement, index) => (
                <AnnouncementCard key={announcement.id} announcement={announcement} delay={index * 80} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- All Announcements + Sidebar ---------- */}
      <section className="section section--alt">
        <div className="container announcements-layout">
          <div className="announcements-main">
            <SectionTitle eyebrow="Full Archive" title="All Announcements" align="left" />

            <div className="filter-bar" role="tablist" aria-label="Filter announcements by category">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  className={`filter-bar__btn${activeFilter === filter.id ? ' filter-bar__btn--active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  <filter.icon aria-hidden="true" />
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="grid grid--2 announcements-grid">
              {filtered.map((announcement, index) => (
                <AnnouncementCard key={announcement.id} announcement={announcement} delay={(index % 4) * 60} />
              ))}
            </div>

            {filtered.length === 0 && <p className="announcements-empty">No announcements in this category right now.</p>}
          </div>

          <aside className="announcements-sidebar">
            <Reveal as="div" className="sidebar-card">
              <h3>
                <AlertCircle aria-hidden="true" /> Upcoming Deadlines
              </h3>
              <ul>
                {deadlines.map((item) => (
                  <li key={item.id}>
                    <span className="sidebar-card__date">{formatDate(item.date)}</span>
                    <span>{item.title}</span>
                  </li>
                ))}
                {deadlines.length === 0 && <li className="sidebar-card__empty">No active deadlines.</li>}
              </ul>
            </Reveal>

            <Reveal as="div" className="sidebar-card" delay={100}>
              <h3>
                <Bell aria-hidden="true" /> Important Reminders
              </h3>
              <ul>
                {reminders.map((item) => (
                  <li key={item.id}>
                    <span className="sidebar-card__date">{formatDate(item.date)}</span>
                    <span>{item.title}</span>
                  </li>
                ))}
                {reminders.length === 0 && <li className="sidebar-card__empty">No active reminders.</li>}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}

export default Announcements;
