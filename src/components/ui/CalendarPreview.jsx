import './CalendarPreview.css';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/**
 * Static, presentational month-grid calendar. Version 1 does not include a
 * fully interactive calendar backend — this highlights which days have
 * events scheduled so visitors get an at-a-glance view of a busy month.
 */
function CalendarPreview({ year, month, markedDays = [] }) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = firstDay.getDay();
  const monthLabel = firstDay.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const cells = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="calendar-preview">
      <div className="calendar-preview__header">
        <h3>{monthLabel}</h3>
        <span className="calendar-preview__legend">
          <span className="calendar-preview__dot" aria-hidden="true" /> Event scheduled
        </span>
      </div>
      <div className="calendar-preview__weekdays" aria-hidden="true">
        {WEEKDAYS.map((day, i) => (
          <span key={`${day}-${i}`}>{day}</span>
        ))}
      </div>
      <div className="calendar-preview__grid">
        {cells.map((day, index) => (
          <span
            key={index}
            className={`calendar-preview__cell${day === null ? ' calendar-preview__cell--empty' : ''}${
              day && markedDays.includes(day) ? ' calendar-preview__cell--marked' : ''
            }`}
          >
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}

export default CalendarPreview;
