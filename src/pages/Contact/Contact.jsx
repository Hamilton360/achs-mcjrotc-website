import { useState } from 'react';
import { Clock, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import Reveal from '../../components/ui/Reveal';
import FaqAccordion from '../../components/ui/FaqAccordion';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { instructors } from '../../data/staff';
import { contactFaqs } from '../../data/faqs';
import './Contact.css';

const initialForm = { name: '', email: '', role: 'Prospective Cadet', subject: '', message: '' };

function Contact() {
  useDocumentTitle('Contact');
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Version 1 has no backend — this simulates a network request so the UI
  // demonstrates a realistic loading + confirmation flow.
  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData(initialForm);
    }, 1100);
  };

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Questions about enrollment, uniforms, or the program in general? We'd love to hear from you."
      />

      <section className="section">
        <div className="container contact-layout">
          {/* ---------- Contact Form ---------- */}
          <Reveal as="div" className="contact-form-card">
            <h2>Send Us a Message</h2>
            {status === 'success' ? (
              <div className="contact-form__success" role="status">
                <Send aria-hidden="true" />
                <h3>Message Sent</h3>
                <p>Thank you for reaching out. An instructor will respond within 1–2 business days.</p>
                <button type="button" className="btn btn-outline-dark" onClick={() => setStatus('idle')}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="name">Full Name *</label>
                    <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} />
                  </div>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="role">I am a...</label>
                  <select id="role" name="role" value={formData.role} onChange={handleChange}>
                    <option>Prospective Cadet</option>
                    <option>Current Cadet</option>
                    <option>Parent / Guardian</option>
                    <option>Community Member</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="subject">Subject *</label>
                  <input id="subject" name="subject" type="text" required value={formData.subject} onChange={handleChange} />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows="5" required value={formData.message} onChange={handleChange} />
                </div>

                <button type="submit" className="btn btn-primary btn-block" disabled={status === 'submitting'}>
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="spin-icon" aria-hidden="true" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send aria-hidden="true" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>

          {/* ---------- School Info & Instructor Contacts ---------- */}
          <div className="contact-info">
            <Reveal as="div" className="contact-info-card">
              <h3>School Information</h3>
              <ul>
                <li>
                  <MapPin aria-hidden="true" />
                  <span>Abraham Clark High School<br />1 Devils Way, Roselle, NJ 07203</span>
                </li>
                <li>
                  <Phone aria-hidden="true" />
                  <span>(908) 555-0142</span>
                </li>
                <li>
                  <Mail aria-hidden="true" />
                  <span>mcjrotc@rosellepublicschools.org</span>
                </li>
                <li>
                  <Clock aria-hidden="true" />
                  <span>Monday – Friday, 7:30 AM – 3:00 PM</span>
                </li>
              </ul>
            </Reveal>

            <Reveal as="div" className="contact-info-card" delay={80}>
              <h3>Instructor Contacts</h3>
              <ul className="contact-info-card__instructors">
                {instructors.map((instructor) => (
                  <li key={instructor.id}>
                    <strong>{instructor.name}</strong>
                    <span>{instructor.role}</span>
                    <span className="contact-info-card__email">
                      {instructor.id}.instructor@rosellepublicschools.org
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="div" className="contact-map" delay={140}>
              <MapPin aria-hidden="true" />
              <span>Map embed coming soon</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow="Common Questions" title="Frequently Asked Questions" />
          <FaqAccordion items={contactFaqs} />
        </div>
      </section>
    </>
  );
}

export default Contact;
