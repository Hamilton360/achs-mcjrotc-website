import { Link } from 'react-router-dom';
import { Award, CalendarDays, Camera, Megaphone, Quote } from 'lucide-react';
import Hero from '../../components/ui/Hero';
import SectionTitle from '../../components/ui/SectionTitle';
import Reveal from '../../components/ui/Reveal';
import StatCard from '../../components/ui/StatCard';
import AnnouncementCard from '../../components/ui/AnnouncementCard';
import EventCard from '../../components/ui/EventCard';
import GalleryCard from '../../components/ui/GalleryCard';
import CTASection from '../../components/ui/CTASection';
import PlaceholderImage from '../../components/ui/PlaceholderImage';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { coreValues } from '../../data/coreValues';
import { announcements } from '../../data/announcements';
import { events } from '../../data/events';
import { homeStats } from '../../data/stats';
import { galleryImages } from '../../data/gallery';
import { cadetSpotlight } from '../../data/spotlight';
import { iconMap } from '../../utils/iconMap';
import './Home.css';

// Quick links surfaced right below the fold to help every audience (cadets,
// parents, prospective students) find the page most relevant to them fast.
const quickLinks = [
  { icon: 'ShieldCheck', label: 'About the Unit', description: 'Our mission, history, and values.', to: '/about' },
  { icon: 'Users', label: 'Leadership', description: 'Meet our instructors and cadet staff.', to: '/leadership' },
  { icon: 'CalendarDays', label: 'Events Calendar', description: 'Competitions, service, and ceremonies.', to: '/events' },
  { icon: 'ShieldQuestion', label: 'Join MCJROTC', description: 'See if the program is right for you.', to: '/join' },
];

function Home() {
  useDocumentTitle('Home');

  const featuredAnnouncements = announcements.filter((item) => item.featured).slice(0, 3);
  const upcomingEvents = events.slice(0, 3);
  const featuredPhotos = galleryImages.slice(0, 6);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <Hero
        eyebrow="Abraham Clark High School · Roselle, NJ"
        title="Building Tomorrow's Leaders, Today."
        subtitle="The ACHS Marine Corps JROTC program develops citizenship, leadership, and character in every cadet through discipline, service, and teamwork."
        primaryCta={{ label: 'Join MCJROTC', to: '/join' }}
        secondaryCta={{ label: 'Explore the Program', to: '/about' }}
      />

      {/* ---------- Welcome & Mission ---------- */}
      <section className="section">
        <div className="container home-welcome">
          <Reveal className="home-welcome__copy">
            <span className="eyebrow">Welcome to the Unit</span>
            <h2>A Program Built on Honor, Courage, and Commitment</h2>
            <p>
              For over a decade, the ACHS MCJROTC program has partnered with the United States Marine Corps to
              instill leadership, discipline, and a sense of civic responsibility in the cadets of Abraham Clark
              High School. Whether or not a cadet ever joins the military, the skills learned here — public
              speaking, teamwork, physical fitness, and integrity — last a lifetime.
            </p>
            <p className="home-welcome__mission">
              <strong>Our mission:</strong> to develop informed, responsible citizens and leaders of character
              through structured leadership education, physical fitness, and community service.
            </p>
            <Link to="/about" className="btn btn-primary">
              Learn Our Story
            </Link>
          </Reveal>
          <Reveal className="home-welcome__media" delay={120}>
            <PlaceholderImage label="Cadets in Formation" colorway="scarlet" ratio="1 / 1" />
          </Reveal>
        </div>
      </section>

      {/* ---------- Core Values ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            eyebrow="What We Stand For"
            title="Marine Corps Core Values"
            subtitle="Every lesson, drill, and service project reinforces the same three pillars that guide United States Marines."
          />
          <div className="grid grid--3">
            {coreValues.map((value, index) => {
              const Icon = iconMap[value.icon] || iconMap.Star;
              return (
                <Reveal as="article" key={value.id} className="value-card" delay={index * 100}>
                  <span className="value-card__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Quick Links ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Find What You Need" title="Quick Links" />
          <div className="grid grid--4">
            {quickLinks.map((link, index) => {
              const Icon = iconMap[link.icon] || iconMap.Star;
              return (
                <Reveal key={link.to} delay={index * 80}>
                  <Link to={link.to} className="quick-link-card">
                    <Icon aria-hidden="true" className="quick-link-card__icon" />
                    <h3>{link.label}</h3>
                    <p>{link.description}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Announcements & Events Preview ---------- */}
      <section className="section section--alt">
        <div className="container home-preview-grid">
          <div>
            <div className="home-preview-grid__header">
              <SectionTitle align="left" eyebrow="Stay Informed" title="Latest Announcements" />
              <Link to="/announcements" className="home-preview-grid__link">
                View All <Megaphone aria-hidden="true" />
              </Link>
            </div>
            <div className="home-preview-grid__stack">
              {featuredAnnouncements.map((announcement, index) => (
                <AnnouncementCard key={announcement.id} announcement={announcement} delay={index * 80} />
              ))}
            </div>
          </div>

          <div>
            <div className="home-preview-grid__header">
              <SectionTitle align="left" eyebrow="Mark Your Calendar" title="Upcoming Events" />
              <Link to="/events" className="home-preview-grid__link">
                Full Calendar <CalendarDays aria-hidden="true" />
              </Link>
            </div>
            <div className="home-preview-grid__stack">
              {upcomingEvents.map((event, index) => (
                <EventCard key={event.id} event={event} delay={index * 80} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Cadet Spotlight ---------- */}
      <section className="section section--dark">
        <div className="container spotlight">
          <Reveal className="spotlight__media">
            <PlaceholderImage label="Cadet Spotlight Photo" colorway="gold" ratio="3 / 4" />
          </Reveal>
          <Reveal className="spotlight__copy" delay={120}>
            <span className="eyebrow eyebrow--light">
              <Award aria-hidden="true" /> Cadet Spotlight
            </span>
            <h2>{cadetSpotlight.name}</h2>
            <p className="spotlight__grade">{cadetSpotlight.grade}</p>
            <p>{cadetSpotlight.achievement}</p>
            <blockquote className="spotlight__quote">
              <Quote aria-hidden="true" />
              <p>{cadetSpotlight.quote}</p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* ---------- Statistics ---------- */}
      <section className="section stats-section">
        <div className="container">
          <SectionTitle
            eyebrow="Our Impact"
            title="ACHS MCJROTC by the Numbers"
            subtitle="A snapshot of what our cadets accomplish together each year."
          />
          <div className="grid grid--4">
            {homeStats.map((stat, index) => (
              <StatCard key={stat.id} value={stat.value} label={stat.label} icon={stat.icon} delay={index * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Featured Images ---------- */}
      <section className="section section--alt">
        <div className="container">
          <div className="home-preview-grid__header">
            <SectionTitle align="left" eyebrow="Life in the Unit" title="Featured Moments" />
            <Link to="/gallery" className="home-preview-grid__link">
              Full Gallery <Camera aria-hidden="true" />
            </Link>
          </div>
          <div className="gallery-grid gallery-grid--home">
            {featuredPhotos.map((image, index) => (
              <GalleryCard key={image.id} image={image} delay={index * 60} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <CTASection
        eyebrow="Ready to Lead?"
        title="Your Journey as a Cadet Starts Here"
        subtitle="Enrollment is open to all Abraham Clark High School students, grades 9 through 12. No prior military experience required."
        primaryLabel="Start Your Enrollment"
        primaryTo="/join"
        secondaryLabel="Contact the Unit"
        secondaryTo="/contact"
      />
    </>
  );
}

export default Home;
