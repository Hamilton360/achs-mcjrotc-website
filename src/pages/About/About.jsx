import { Link } from 'react-router-dom';
import { Target, Eye } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import Reveal from '../../components/ui/Reveal';
import PlaceholderImage from '../../components/ui/PlaceholderImage';
import CTASection from '../../components/ui/CTASection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { coreValues } from '../../data/coreValues';
import { iconMap } from '../../utils/iconMap';
import './About.css';

// Program milestones used in the unit history timeline.
const historyMilestones = [
  { year: '2011', title: 'Unit Chartered', description: 'Abraham Clark High School partners with the U.S. Marine Corps to establish the MCJROTC program.' },
  { year: '2014', title: 'First Regional Title', description: 'The unarmed drill team brings home the unit\'s first regional championship trophy.' },
  { year: '2018', title: 'CyberPatriot Team Founded', description: 'The unit expands into cyber defense competition, adding a STEM pathway for cadets.' },
  { year: '2022', title: 'Community Service Milestone', description: 'Cadets surpass 10,000 cumulative hours of community service across Roselle and Union County.' },
  { year: '2026', title: 'Program Today', description: 'Over 120 cadets participate annually across drill, athletics, cyber defense, and leadership teams.' },
];

// Concrete benefits of participation, shown as an icon-led checklist.
const benefits = [
  { icon: 'GraduationCap', title: 'Academic Credit', description: 'MCJROTC counts as an elective credit toward graduation at Abraham Clark High School.' },
  { icon: 'Users', title: 'Leadership Experience', description: 'Cadets hold real leadership positions, from squad leader to battalion commander.' },
  { icon: 'HeartHandshake', title: 'Community Impact', description: 'Structured service projects build empathy and civic responsibility.' },
  { icon: 'Dumbbell', title: 'Physical Fitness', description: 'Regular physical training builds healthy, lifelong habits.' },
  { icon: 'Award', title: 'Scholarship Opportunities', description: 'Top cadets can qualify for MCJROTC-specific college scholarships.' },
  { icon: 'Briefcase', title: 'Career Readiness', description: 'Resume-building skills in public speaking, teamwork, and time management.' },
];

function About() {
  useDocumentTitle('About the Unit');

  return (
    <>
      <PageBanner
        title="About the Unit"
        subtitle="Learn about our program overview, history, mission, and why hundreds of ACHS students have chosen to become cadets."
      />

      {/* ---------- Program Overview ---------- */}
      <section className="section">
        <div className="container about-overview">
          <Reveal className="about-overview__copy">
            <span className="eyebrow">Program Overview</span>
            <h2>A Leadership Laboratory Inside Abraham Clark High School</h2>
            <p>
              The ACHS Marine Corps Junior ROTC program is a partnership between Abraham Clark High School and the
              United States Marine Corps, designed to develop citizenship and leadership in young people. Cadets
              take a structured leadership education course during the school day and have the option to
              participate in a wide range of extracurricular teams, including drill, color guard, Raider
              (physical fitness), academic, and CyberPatriot cyber defense competitions.
            </p>
            <p>
              The program is open to all students in grades 9 through 12, regardless of whether they plan to
              pursue a military career. There is no military service obligation associated with enrollment.
            </p>
          </Reveal>
          <Reveal className="about-overview__media" delay={120}>
            <PlaceholderImage label="Cadets at Assembly" colorway="dark" ratio="1 / 1" />
          </Reveal>
        </div>
      </section>

      {/* ---------- Mission & Vision ---------- */}
      <section className="section section--alt">
        <div className="container">
          <div className="grid grid--2 mission-vision">
            <Reveal className="mission-vision__card">
              <Target aria-hidden="true" />
              <h3>Our Mission</h3>
              <p>
                To develop informed, responsible citizens and leaders of character through structured leadership
                education, physical fitness, and community service, in partnership with the United States Marine
                Corps.
              </p>
            </Reveal>
            <Reveal className="mission-vision__card" delay={100}>
              <Eye aria-hidden="true" />
              <h3>Our Vision</h3>
              <p>
                To be the premier leadership program at Abraham Clark High School, recognized for producing
                confident, disciplined, and service-minded graduates ready for success in college, career, or
                the military.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Unit History ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Our Story" title="Unit History" subtitle="Key milestones in the growth of ACHS MCJROTC." />
          <ol className="timeline">
            {historyMilestones.map((milestone, index) => (
              <Reveal as="li" key={milestone.year} className="timeline__item" delay={index * 90}>
                <span className="timeline__year">{milestone.year}</span>
                <div className="timeline__content">
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Marine Corps Values ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow="Character First" title="Marine Corps Values" />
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

      {/* ---------- Benefits ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Why It Matters"
            title="Benefits of MCJROTC"
            subtitle="A well-rounded program that pays dividends far beyond high school."
          />
          <div className="grid grid--3">
            {benefits.map((benefit, index) => {
              const Icon = iconMap[benefit.icon] || iconMap.Star;
              return (
                <Reveal as="article" key={benefit.title} className="benefit-card" delay={index * 80}>
                  <Icon aria-hidden="true" className="benefit-card__icon" />
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Why Join ---------- */}
      <section className="section section--dark">
        <div className="container why-join">
          <Reveal className="why-join__copy">
            <span className="eyebrow eyebrow--light">Consider This</span>
            <h2>Why Students Should Join</h2>
            <p>
              High school is full of opportunities to try new things — few offer the structure, mentorship, and
              sense of purpose that MCJROTC provides. Cadets leave the program with tangible leadership
              experience, a stronger resume, lasting friendships, and the confidence that comes from being
              tested and rising to the occasion.
            </p>
            <Link to="/join" className="btn btn-gold">
              See How to Join
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Have Questions About the Program?"
        subtitle="Reach out to our instructors — we're happy to walk you through what a typical semester looks like."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Meet Our Leadership"
        secondaryTo="/leadership"
      />
    </>
  );
}

export default About;
