import { Link } from 'react-router-dom';
import { BarChart3, CalendarPlus, ExternalLink, FilePlus2, ShieldAlert } from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';
import StatCard from '../../components/ui/StatCard';
import Reveal from '../../components/ui/Reveal';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { announcements } from '../../data/announcements';
import { events } from '../../data/events';
import { volunteerOpportunities } from '../../data/communityService';
import { galleryImages } from '../../data/gallery';
import { cadetChain } from '../../data/staff';
import './S5Dashboard.css';

const quickActions = [
  { icon: FilePlus2, label: 'New Announcement' },
  { icon: CalendarPlus, label: 'New Event' },
  { icon: BarChart3, label: 'Export Service Report' },
];

/**
 * S-5 (Public Affairs) Control Center — a front-end-only mockup of an
 * internal staff dashboard. There is no authentication or backend wired up
 * in Version 1; every action button here is a non-functional UI placeholder.
 */
function S5Dashboard() {
  useDocumentTitle('S-5 Control Center');

  const dashboardCards = [
    {
      icon: 'Megaphone',
      title: 'Manage Announcements',
      description: 'Create, edit, and archive unit announcements shown on the public site.',
      stat: `${announcements.length} Active`,
    },
    {
      icon: 'CalendarDays',
      title: 'Manage Events',
      description: 'Add competitions, service events, and ceremonies to the events calendar.',
      stat: `${events.length} Scheduled`,
    },
    {
      icon: 'HeartHandshake',
      title: 'Community Service Tracking',
      description: 'Log cadet volunteer hours and manage service event signup rosters.',
      stat: `${volunteerOpportunities.length} Open`,
    },
    {
      icon: 'Image',
      title: 'Manage Gallery',
      description: 'Upload new photos and organize them into gallery categories.',
      stat: `${galleryImages.length} Photos`,
    },
    {
      icon: 'BarChart3',
      title: 'Website Statistics',
      description: 'View visitor traffic, popular pages, and engagement trends over time.',
      stat: '1,240 Visits',
    },
    {
      icon: 'Users',
      title: 'Cadet Staff Roster',
      description: 'Update the cadet chain of command and staff position assignments.',
      stat: `${cadetChain.length} Positions`,
    },
  ];

  return (
    <div className="s5-dashboard">
      {/* ---------- Dashboard Header ---------- */}
      <header className="s5-header">
        <div className="container s5-header__inner">
          <div>
            <span className="eyebrow eyebrow--light">Staff Area</span>
            <h1>S-5 Control Center</h1>
            <p>Public Affairs dashboard for managing announcements, events, and site content.</p>
          </div>
          <Link to="/" className="btn btn-outline">
            View Live Site <ExternalLink aria-hidden="true" />
          </Link>
        </div>
      </header>

      <div className="container">
        {/* ---------- Mockup Notice ---------- */}
        <Reveal className="s5-notice">
          <ShieldAlert aria-hidden="true" />
          <p>
            This is a front-end mockup for Version 1. No authentication, database, or live editing is connected
            yet — buttons and forms here are placeholders for future development.
          </p>
        </Reveal>

        {/* ---------- At a Glance Stats ---------- */}
        <section className="s5-stats section">
          <h2 className="s5-section-heading">At a Glance</h2>
          <div className="grid grid--4">
            <StatCard value={announcements.length} label="Announcements" icon="Megaphone" />
            <StatCard value={events.length} label="Upcoming Events" icon="CalendarDays" />
            <StatCard value="2,400+" label="Service Hours (YTD)" icon="HeartHandshake" />
            <StatCard value={galleryImages.length} label="Gallery Photos" icon="Image" />
          </div>
        </section>

        {/* ---------- Management Cards ---------- */}
        <section className="section">
          <h2 className="s5-section-heading">Manage Content</h2>
          <div className="grid grid--3">
            {dashboardCards.map((card, index) => (
              <DashboardCard key={card.title} {...card} delay={index * 60} />
            ))}
          </div>
        </section>

        {/* ---------- Quick Actions ---------- */}
        <section className="section s5-quick-actions-section">
          <h2 className="s5-section-heading">Quick Actions</h2>
          <div className="s5-quick-actions">
            {quickActions.map((action) => (
              <button type="button" key={action.label} className="s5-quick-action">
                <action.icon aria-hidden="true" />
                {action.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default S5Dashboard;
