// Formats an ISO date string (e.g. "2026-09-14") into a readable display date.
export function formatDate(isoDate, options = {}) {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  });
}

// Splits an ISO date into { month, day } for calendar-style badges.
export function formatDateParts(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  return {
    month: date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    day: date.toLocaleDateString('en-US', { day: 'numeric' }),
    weekday: date.toLocaleDateString('en-US', { weekday: 'short' }),
  };
}
