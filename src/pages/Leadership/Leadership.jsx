import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import StaffCard from '../../components/ui/StaffCard';
import Reveal from '../../components/ui/Reveal';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { instructors, cadetChain } from '../../data/staff';
import './Leadership.css';

function Leadership() {
  useDocumentTitle('Leadership & Staff');

  return (
    <>
      <PageBanner
        title="Leadership & Staff"
        subtitle="Meet the Marine Corps instructors who lead the program and the cadets who run the battalion day to day."
      />

      {/* ---------- Instructors ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Our Instructors"
            title="Marine Corps Instructor Staff"
            subtitle="Every ACHS MCJROTC unit is led by retired Marine Corps instructors certified to teach leadership education."
          />
          <div className="grid grid--2">
            {instructors.map((instructor, index) => (
              <StaffCard
                key={instructor.id}
                name={instructor.name}
                role={instructor.role}
                initials={instructor.initials}
                bio={instructor.bio}
                credentials={instructor.credentials}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Cadet Chain of Command ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            eyebrow="Student Leadership"
            title="Cadet Chain of Command"
            subtitle="Cadets earn staff positions through performance, leadership potential, and time in the program."
          />
          <div className="grid grid--4">
            {cadetChain.map((cadet, index) => (
              <StaffCard
                key={cadet.id}
                name={cadet.name}
                role={cadet.position}
                rank={cadet.rank}
                responsibilities={cadet.responsibilities}
                delay={index * 70}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Staff Positions Explainer ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="How It Works" title="Staff Positions & Responsibilities" align="left" />
          <Reveal className="staff-explainer">
            <p>
              Just like an active-duty Marine Corps unit, the ACHS cadet battalion is organized into staff
              sections (S-1 through S-5) that mirror real military organizational structure. Each section is led
              by a cadet officer and is responsible for a specific function of the unit — from personnel and
              logistics to public affairs. Cadets apply and interview for these positions each year, and
              promotion is based on merit, attendance, physical fitness, and leadership potential demonstrated in
              the classroom and at events.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default Leadership;
