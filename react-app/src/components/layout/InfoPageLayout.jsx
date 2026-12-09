import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import LandingNav from './LandingNav';
import LandingFooter from './LandingFooter';
import { BRAND_NAME, WHATSAPP_NUMBER } from '../../config/contact';

export default function InfoPageLayout({ title, subtitle, updatedAt, sections }) {
  useEffect(() => {
    document.title = `${title} — ${BRAND_NAME}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [title]);

  return (
    <>
      <LandingNav />

      <section className="info-hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="info-hero-inner">
          <Link to="/" className="tutor-back-link">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <h1 className="info-hero-title">{title}</h1>
          <p className="info-hero-sub">{subtitle}</p>
          {updatedAt && <p className="info-updated">Last updated: {updatedAt}</p>}
        </div>
      </section>

      <main className="info-main">
        <div className="info-card">
          {sections.map((section) => (
            <section className="info-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="info-cta-box">
            <div>
              <h3>Have a question or need a tutor?</h3>
              <p>Connect directly with the {BRAND_NAME} team on WhatsApp.</p>
            </div>
            <div className="info-cta-actions">
              <Link to="/" className="btn-primary">
                Need a Tutor
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-inline"
              >
                <MessageCircle size={17} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </>
  );
}
