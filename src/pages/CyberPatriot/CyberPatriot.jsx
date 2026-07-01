import { Cpu, Lock, Network, ShieldAlert, Terminal, Trophy } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import Reveal from '../../components/ui/Reveal';
import PlaceholderImage from '../../components/ui/PlaceholderImage';
import CTASection from '../../components/ui/CTASection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './CyberPatriot.css';

const benefits = [
  { icon: Lock, title: 'Real Cybersecurity Skills', description: 'Learn to secure Windows, Linux, and Cisco networking systems used in the real world.' },
  { icon: Trophy, title: 'National Competition', description: 'Compete against thousands of teams nationwide in the Air & Space Forces Association CyberPatriot program.' },
  { icon: Cpu, title: 'STEM Career Pathways', description: 'Build a foundation for careers in cybersecurity, IT, and computer science.' },
  { icon: Network, title: 'Team-Based Problem Solving', description: 'Work in small teams under pressure to find and fix vulnerabilities before time runs out.' },
];

const initiatives = [
  'Partnership with the school\'s computer science department for shared lab time and mentorship.',
  'Peer-led "cyber fundamentals" workshops open to any interested cadet before tryouts.',
  'Ongoing practice using previous seasons\' CyberPatriot training images.',
  'Exploration of industry-recognized certifications as a long-term team goal.',
];

function CyberPatriot() {
  useDocumentTitle('CyberPatriot Team');

  return (
    <>
      <PageBanner
        title="CyberPatriot Team"
        subtitle="ACHS MCJROTC's cyber defense competition team — where cadets become the last line of defense."
      />

      {/* ---------- Team Overview ---------- */}
      <section className="section">
        <div className="container cyber-overview">
          <Reveal className="cyber-overview__copy">
            <span className="eyebrow">Team Overview</span>
            <h2>Defending Networks, Building Futures</h2>
            <p>
              The ACHS CyberPatriot Team is a student-led cyber defense squad within the MCJROTC unit. Cadets are
              given virtual, intentionally vulnerable operating system images and race against the clock —
              and other teams nationwide — to find and fix security flaws while keeping critical services
              running.
            </p>
            <p>
              No prior programming or IT experience is required to try out. The team welcomes cadets who are
              curious, detail-oriented, and willing to learn — many members join with zero technical background.
            </p>
          </Reveal>
          <Reveal className="cyber-overview__media" delay={120}>
            <PlaceholderImage label="Cyber Defense Lab" icon={Terminal} colorway="dark" ratio="1 / 1" />
          </Reveal>
        </div>
      </section>

      {/* ---------- What is CyberPatriot ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            eyebrow="Background"
            title="What Is CyberPatriot?"
            subtitle="The National Youth Cyber Education Program, created by the Air & Space Forces Association."
          />
          <Reveal className="cyber-info-card">
            <ShieldAlert aria-hidden="true" />
            <p>
              CyberPatriot is the nation's largest youth cyber defense competition, engaging thousands of teams
              across the country each season. Teams are given a set of virtual machine images loaded with
              vulnerabilities, malware, and misconfigurations. Working against the clock, cadets must identify
              and correct these issues while maintaining critical services — all without a network connection to
              search for help online, mirroring real-world incident response.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Benefits ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Why Join" title="Benefits of Joining the Team" />
          <div className="grid grid--4">
            {benefits.map((benefit, index) => (
              <Reveal as="article" key={benefit.title} className="cyber-benefit-card" delay={index * 80}>
                <benefit.icon aria-hidden="true" />
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Recruitment & Meeting Info ---------- */}
      <section className="section section--alt">
        <div className="container cyber-recruit">
          <Reveal className="cyber-recruit__card">
            <span className="eyebrow">Recruitment</span>
            <h3>Ready to Try Out?</h3>
            <p>
              Tryouts are held at the start of each competition season (typically September). Interested cadets
              should attend an information session — no technical background required, just curiosity and a
              willingness to learn.
            </p>
          </Reveal>
          <Reveal className="cyber-recruit__card" delay={100}>
            <span className="eyebrow">Meeting Information</span>
            <h3>Practice Schedule</h3>
            <ul className="cyber-recruit__list">
              <li><strong>When:</strong> Tuesdays &amp; Thursdays, 3:15 PM – 4:45 PM</li>
              <li><strong>Where:</strong> ACHS Computer Lab, Room 214</li>
              <li><strong>Who:</strong> Open to all current MCJROTC cadets</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- Technology Initiatives ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Looking Ahead" title="Technology Initiatives" align="left" />
          <Reveal>
            <ul className="cyber-initiatives">
              {initiatives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Interested in Cyber Defense?"
        subtitle="Reach out to the CyberPatriot team coach to learn more about tryouts and practice."
        primaryLabel="Contact the Unit"
        primaryTo="/contact"
        secondaryLabel="Join MCJROTC"
        secondaryTo="/join"
      />
    </>
  );
}

export default CyberPatriot;
