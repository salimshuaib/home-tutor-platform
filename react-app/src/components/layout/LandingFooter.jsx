import { Link } from 'react-router-dom';
import { BRAND_NAME, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../../config/contact';

export default function LandingFooter() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="footer-brand-name">
            Prodigy <span>Home</span> Tutors
          </div>
          <p className="footer-brand-desc">
            {BRAND_NAME} connects families with verified, qualified home tutors across Delhi NCR.
          </p>
        </div>
        <div>
          <div className="footer-col-title">Explore</div>
          <ul className="footer-links">
            <li><Link to="/">Parent Inquiry</Link></li>
            <li><Link to="/tutor">Tutor Homepage</Link></li>
            <li><a href="/#how-it-works">How It Works</a></li>
            <li><a href="/#subjects">Subjects</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            <li><a href="/#pricing">Pricing</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Contact Us</div>
          <ul className="footer-links">
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`tel:+${WHATSAPP_NUMBER}`}>Call: {WHATSAPP_DISPLAY}</a>
            </li>
            <li><span>New Delhi &amp; NCR</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom footer-bottom-row">
        <p>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
        <div className="footer-bottom-links">
          <Link to="/about">About Us</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
