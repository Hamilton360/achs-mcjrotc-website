import { useState } from 'react';
import { CalendarDays, CheckCircle2, MapPin, Users2 } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import StatCard from '../../components/ui/StatCard';
import Reveal from '../../components/ui/Reveal';
import CTASection from '../../components/ui/CTASection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { volunteerOpportunities } from '../../data/communityService';
import { serviceStats } from '../../data/stats';
import { formatDate } from '../../utils/formatDate';
import './CommunityService.css';

// Reasons service is core to the MCJROTC curriculum, shown as a checklist.
const whyServiceMatters = [
  'Builds empathy and a sense of responsibility to the local community.',
  'Reinforces the Marine Corps value of putting others before self.',
  'Provides real hour totals cadets can use for school and scholarship requirements.',
  'Connects cadets with local nonprofits, veterans organizations, and civic groups.',
];

/**
 * Individual volunteer opportunity card with a self-contained signup flow.
 * Version 1 has no backend, so clicking "Sign Up" simulates a brief loading
 * state before confirming interest — a realistic placeholder for a future
 * form submission.
 */
function VolunteerCard({ opportunity, delay }) {
  const [status, setStatus] = useState('idle');

  const handleSignUp = () => {
    setStatus('loading');
    setTimeout(() => setStatus('submitted'), 900);
  };

  return (
    <Reveal as="article" className="volunteer-card" delay={delay}>
      <div className="volunteer-card__header">
        <h3>{opportunity.title}</h3>
        <span className="volunteer-card__spots">
          <Users2 aria-hidden="true" /> {opportunity.spotsAvailable} spots
        </span>
      </div>
      <p className="volunteer-card__description">{opportunity.description}</p>
      <div className="volunteer-card__meta">
        <span>
          <CalendarDays aria-hidden="true" /> {formatDate(opportunity.date)}
        </span>
        <span>
          <MapPin aria-hidden="true" /> {opportunity.location}
        </span>
      </div>

      {status === 'submitted' ? (
        <p className="volunteer-card__confirmation">
          <CheckCircle2 aria-hidden="true" /> Interest submitted — a leader will follow up with details.
        </p>
      ) : (
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={handleSignUp}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Submitting...' : 'Sign Up to Volunteer'}
        </button>
      )}
    </Reveal>
  );
}

function CommunityService() {
  useDocumentTitle('Community Service');

  return (
    <>
      <PageBanner
        title="Community Service"
        subtitle="Service before self — see how ACHS cadets give back to Roselle and the surrounding community."
      />

      {/* ---------- Why Service Matters ---------- */}
      <section className="section">
        <div className="container community-info">
          <Reveal className="community-info__copy">
            <span className="eyebrow">Service Before Self</span>
            <h2>Why Community Service Matters</h2>
            <p>
              Community service is one of the four pillars of MCJROTC, alongside leadership education, physical
              fitness, and academics. Cadets are expected to complete service hours every semester, but the goal
              is bigger than a requirement — it's about instilling a lifelong habit of giving back.
            </p>
            <ul className="community-info__list">
              {whyServiceMatters.map((point) => (
                <li key={point}>
                  <CheckCircle2 aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- Impact Statistics ---------- */}
      <section className="section stats-section">
        <div className="container">
          <SectionTitle
            eyebrow="Our Impact"
            title="Community Impact by the Numbers"
            subtitle="What the ACHS cadet corps contributes to the Roselle community each year."
          />
          <div className="grid grid--4">
            {serviceStats.map((stat, index) => (
              <StatCard key={stat.id} value={stat.value} label={stat.label} icon={stat.icon} delay={index * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Volunteer Opportunities ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            eyebrow="Get Involved"
            title="Volunteer Opportunities"
            subtitle="Sign up below to reserve a spot at an upcoming service event. Hours are logged automatically for participating cadets."
          />
          <div className="grid grid--2">
            {volunteerOpportunities.map((opportunity, index) => (
              <VolunteerCard key={opportunity.id} opportunity={opportunity} delay={index * 80} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Looking for a Custom Service Project?"
        subtitle="Local organizations and community members can request cadet volunteers for one-time or recurring projects."
        primaryLabel="Request Volunteers"
        primaryTo="/contact"
      />
    </>
  );
}

export default CommunityService;
