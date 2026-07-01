// Placeholder events data for the Events Calendar and Home preview sections.
export const events = [
  {
    id: 1,
    title: 'Summer Leadership Camp',
    date: '2026-07-20',
    time: '8:00 AM – 3:00 PM',
    location: 'ACHS Athletic Field',
    category: 'Training',
    description:
      'A week-long leadership development camp focused on team building, land navigation, and small-unit leadership skills.',
  },
  {
    id: 2,
    title: 'Back-to-School Cadet Orientation',
    date: '2026-09-03',
    time: '3:00 PM – 4:30 PM',
    location: 'ACHS MCJROTC Classroom',
    category: 'Meeting',
    description:
      'Kickoff meeting for all current and new cadets to review the year\'s calendar, expectations, and uniform requirements.',
  },
  {
    id: 3,
    title: 'Food Pantry Volunteer Day',
    date: '2026-09-19',
    time: '9:00 AM – 12:00 PM',
    location: 'Roselle Community Food Pantry',
    category: 'Community Service',
    description:
      'Cadets will help sort and distribute donations at the local food pantry. Community service hours will be awarded.',
  },
  {
    id: 4,
    title: 'Regional Drill & Athletic Meet',
    date: '2026-10-10',
    time: '8:00 AM – 5:00 PM',
    location: 'Union County Regional HS',
    category: 'Competition',
    description:
      'Armed and unarmed drill teams, color guard, and the physical fitness team compete against other JROTC units in the region.',
  },
  {
    id: 5,
    title: 'Veterans Day Ceremony',
    date: '2026-11-11',
    time: '10:00 AM – 11:00 AM',
    location: 'ACHS Auditorium',
    category: 'Ceremony',
    description:
      'The Color Guard presents the colors and cadets help host the annual school-wide ceremony honoring local veterans.',
  },
  {
    id: 6,
    title: 'Toys for Tots Collection Drive',
    date: '2026-12-05',
    time: 'All Day',
    location: 'ACHS Main Lobby',
    category: 'Community Service',
    description:
      'Cadets organize and staff the annual toy collection drive in partnership with the Marine Corps Reserve Toys for Tots program.',
  },
  {
    id: 7,
    title: 'CyberPatriot Round 2 Competition',
    date: '2026-12-13',
    time: '9:00 AM – 1:00 PM',
    location: 'ACHS Computer Lab',
    category: 'Competition',
    description:
      'The CyberPatriot team competes in the second online round, defending simulated networks against live vulnerabilities.',
  },
  {
    id: 8,
    title: 'Military Ball',
    date: '2027-01-24',
    time: '6:00 PM – 10:00 PM',
    location: 'Roselle Elks Lodge',
    category: 'Ceremony',
    description:
      'A formal evening of tradition celebrating the achievements of the cadet corps, featuring a receiving line and cake-cutting ceremony.',
  },
];

// Category metadata used for color-coding and filtering across the site.
export const eventCategories = [
  { id: 'all', label: 'All Events' },
  { id: 'Competition', label: 'Competitions' },
  { id: 'Community Service', label: 'Community Service' },
  { id: 'Training', label: 'Training' },
  { id: 'Ceremony', label: 'Ceremonies' },
  { id: 'Meeting', label: 'Meetings' },
];
