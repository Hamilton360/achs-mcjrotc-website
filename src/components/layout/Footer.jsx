import { Link } from 'react-router-dom';
import { Shield, MapPin, Phone, Mail } from 'lucide-react';
import { navLinks } from '../../data/navLinks';
import './Footer.css';

// lucide-react no longer ships branded social logos, so social placeholders
// use simple text badges instead of platform-specific icons.
const socialPlatforms = ['Facebook', 'Instagram', 'YouTube'];

// Site-wide footer with school info, quick links, and social placeholders.
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__brand-col">
          <Link to="/" className="footer__brand">
            <Shield aria-hidden="true" />
            <span>
              <strong>ACHS</strong> MCJROTC
            </span>
          </Link>
          <p className="footer__tagline">
            Building tomorrow's leaders today through citizenship, discipline, and service.
          </p>
          <ul className="footer__social">
            {socialPlatforms.map((platform) => (
              <li key={platform}>
                <a href="#" aria-label={`ACHS MCJROTC on ${platform} (placeholder link)`}>
                  {platform.charAt(0)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Quick Links</h3>
          <ul className="footer__links">
            {navLinks.slice(0, 6).map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">More</h3>
          <ul className="footer__links">
            {navLinks.slice(6).map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/staff">Staff Login</Link>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">School Information</h3>
          <ul className="footer__contact">
            <li>
              <MapPin aria-hidden="true" />
              <span>Abraham Clark High School, 1 Devils Way, Roselle, NJ 07203</span>
            </li>
            <li>
              <Phone aria-hidden="true" />
              <span>(908) 555-0142</span>
            </li>
            <li>
              <Mail aria-hidden="true" />
              <span>mcjrotc@rosellepublicschools.org</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {year} Abraham Clark High School MCJROTC. All rights reserved.</p>
          <p className="footer__disclaimer">
            Semper Fidelis — this site is a program resource and is not an official U.S. Marine Corps recruiting page.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
