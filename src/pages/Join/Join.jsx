import { Link } from 'react-router-dom';
import { Award, CalendarCheck, GraduationCap, Quote, ShieldCheck, Sparkles, Users } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import Reveal from '../../components/ui/Reveal';
import FaqAccordion from '../../components/ui/FaqAccordion';
import CTASection from '../../components/ui/CTASection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { joinFaqs } from '../../data/faqs';
import { testimonials } from '../../data/testimonials';
import './Join.css';

const reasonsToJoin = [
  { icon: ShieldCheck, title: 'Leadership Experience', description: 'Hold real leadership positions and learn to manage people, not just tasks.' },
  { icon: GraduationCap, title: 'Academic Credit', description: 'Earn elective credit toward graduation while building transferable skills.' },
  { icon: Users, title: 'A Built-In Community', description: 'Join a team of cadets who support each other in and out of the classroom.' },
  { icon: Award, title: 'Scholarship Access', description: 'Qualify for MCJROTC-specific scholarships and letters of recommendation.' },
  { icon: Sparkles, title: 'Confidence Building', description: 'Public speaking, drill, and competition push cadets outside their comfort zone.' },
  { icon: CalendarCheck, title: 'Extracurricular Variety', description: 'Try drill, Raider, color guard, academic team, or CyberPatriot — or all of them.' },
];

const enrollmentSteps = [
  { step: '1', title: 'Talk to Your Counselor', description: 'Ask your guidance counselor to add MCJROTC as one of your elective courses for next semester.' },
  { step: '2', title: 'Meet the Instructors', description: 'Stop by the MCJROTC classroom to introduce yourself and ask any questions before day one.' },
  { step: '3', title: 'Get Fitted for a Uniform', description: 'Once enrolled, you\'ll be issued a uniform at no cost and shown how to wear it correctly.' },
  { step: '4', title: 'Report for Day One', description: 'Show up, ask questions, and start building the habits that will define your high school career.' },
];

function Join() {
  useDocumentTitle('Join MCJROTC');

  return (
    <>
      <PageBanner
        title="Join MCJROTC"
        subtitle="Everything you need to know about becoming an ACHS MCJROTC cadet."
      />

      {/* ---------- Reasons to Join ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Why Cadets Join" title="Reasons to Join MCJROTC" />
          <div className="grid grid--3">
            {reasonsToJoin.map((reason, index) => (
              <Reveal as="article" key={reason.title} className="reason-card" delay={index * 70}>
                <reason.icon aria-hidden="true" />
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Enrollment Information ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow="Getting Started" title="How to Enroll" />
          <div className="enrollment-steps">
            {enrollmentSteps.map((item, index) => (
              <Reveal as="div" key={item.step} className="enrollment-step" delay={index * 80}>
                <span className="enrollment-step__number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="In Their Words" title="What Cadets Are Saying" />
          <div className="grid grid--2">
            {testimonials.map((testimonial, index) => (
              <Reveal as="figure" key={testimonial.id} className="testimonial-card" delay={index * 80}>
                <Quote aria-hidden="true" className="testimonial-card__icon" />
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.grade}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow="Common Questions" title="Frequently Asked Questions" />
          <FaqAccordion items={joinFaqs} />
        </div>
      </section>

      <CTASection
        eyebrow="Take the Next Step"
        title="Ready to Become a Cadet?"
        subtitle="Reach out today and an instructor will walk you through enrollment, uniforms, and what to expect on day one."
        primaryLabel="Contact the Unit"
        primaryTo="/contact"
      />

      <p className="join-guidance-note container">
        Already a student at Abraham Clark High School? Talk to your guidance counselor about adding MCJROTC to
        your schedule, or <Link to="/contact">contact us</Link> directly with any questions.
      </p>
    </>
  );
}

export default Join;
