import { useMemo, useState } from 'react';
import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import EventCard from '../../components/ui/EventCard';
import CalendarPreview from '../../components/ui/CalendarPreview';
import CTASection from '../../components/ui/CTASection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { events, eventCategories } from '../../data/events';
import './Events.css';

function Events() {
  useDocumentTitle('Events Calendar');
  const [activeCategory, setActiveCategory] = useState('all');

  const sortedEvents = useMemo(
    () => [...events].sort((a, b) => new Date(a.date) - new Date(b.date)),
    []
  );

  const filteredEvents = useMemo(
    () =>
      activeCategory === 'all'
        ? sortedEvents
        : sortedEvents.filter((event) => event.category === activeCategory),
    [activeCategory, sortedEvents]
  );

  // Feature the soonest upcoming event's month in the calendar preview so the
  // static grid has something meaningful to highlight.
  const referenceEvent =
    sortedEvents.find((event) => new Date(`${event.date}T00:00:00`) >= new Date()) || sortedEvents[0];
  const referenceDate = new Date(`${referenceEvent.date}T00:00:00`);
  const markedDays = sortedEvents
    .filter((event) => {
      const eventDate = new Date(`${event.date}T00:00:00`);
      return eventDate.getMonth() === referenceDate.getMonth() && eventDate.getFullYear() === referenceDate.getFullYear();
    })
    .map((event) => new Date(`${event.date}T00:00:00`).getDate());

  return (
    <>
      <PageBanner
        title="Events Calendar"
        subtitle="Competitions, community service opportunities, ceremonies, and meetings — all in one place."
      />

      <section className="section">
        <div className="container events-layout">
          <div className="events-main">
            <SectionTitle eyebrow="What's Happening" title="Upcoming Events" align="left" />

            <div className="filter-bar" role="tablist" aria-label="Filter events by category">
              {eventCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  className={`filter-bar__btn${activeCategory === category.id ? ' filter-bar__btn--active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="events-list">
              {filteredEvents.map((event, index) => (
                <EventCard key={event.id} event={event} delay={(index % 4) * 60} />
              ))}
              {filteredEvents.length === 0 && (
                <p className="events-empty">No events found in this category.</p>
              )}
            </div>
          </div>

          <aside className="events-sidebar">
            <CalendarPreview
              year={referenceDate.getFullYear()}
              month={referenceDate.getMonth()}
              markedDays={markedDays}
            />
            <div className="events-note">
              <p>
                This calendar preview highlights the month of our next scheduled event. A fully interactive,
                syncable calendar is planned for a future version of this site.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <CTASection
        variant="dark"
        eyebrow="Get Involved"
        title="Want to Compete or Volunteer?"
        subtitle="Cadets of every experience level are welcome at competitions and service events alike."
        primaryLabel="See Community Service"
        primaryTo="/community-service"
        secondaryLabel="Join MCJROTC"
        secondaryTo="/join"
      />
    </>
  );
}

export default Events;
