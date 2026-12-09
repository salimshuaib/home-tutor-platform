import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import LandingNav from '../../components/layout/LandingNav';
import LandingFooter from '../../components/layout/LandingFooter';
import ParentInquiryCard from '../../components/inquiry/ParentInquiryCard';

const HERO_SLIDES = [
  {
    src: '/assets/hero-1.jpg',
    alt: 'Indian high school student studying math at home with a private tutor',
  },
  {
    src: '/assets/hero-2.jpg',
    alt: 'Young student learning at a wooden study table with a home tutor',
  },
  {
    src: '/assets/hero-3.jpg',
    alt: 'Student preparing for exams with a private tutor at home',
  },
];

export default function HomePage() {
  const { hash } = useLocation();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    document.title = 'Prodigy Home Tutors — Expert Home Tuition in Delhi NCR';
    if (hash) {
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slideIdx]);

  function prevSlide() {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function nextSlide() {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  return (
    <>
      <LandingNav />

      {/* HERO */}
      <section className="hero hero-with-photos">
        <div className="hero-carousel" aria-hidden="true">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`hero-carousel-img ${idx === slideIdx ? 'active' : ''}`}
            />
          ))}
        </div>
        <div className="hero-photo-overlay" />
        <div className="hero-grid" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        <button
          type="button"
          className="hero-carousel-btn hero-carousel-prev"
          aria-label="Previous background photo"
          onClick={prevSlide}
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="hero-carousel-btn hero-carousel-next"
          aria-label="Next background photo"
          onClick={nextSlide}
        >
          <ChevronRight size={22} />
        </button>

        <div className="hero-carousel-dots" role="tablist" aria-label="Background photo slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={idx === slideIdx}
              aria-label={`Show photo ${idx + 1}`}
              className={`hero-carousel-dot ${idx === slideIdx ? 'active' : ''}`}
              onClick={() => setSlideIdx(idx)}
            />
          ))}
        </div>
        <div className="hero-inner hero-inquiry-layout">
          <div>
            <div className="hero-badge">
              <div className="hero-badge-dot" />
              <span>Prodigy Home Tutors • Delhi NCR</span>
            </div>
            <h1 className="hero-title">
              Expert Home Tuition in <span className="accent">Delhi</span>
            </h1>
            <p className="hero-desc">
              Prodigy Home Tutors connects you with verified, qualified home tutors for every
              subject and class. Send your quick inquiry on WhatsApp for free and get connected
              within 24 hours.
            </p>
            <div className="hero-actions">
              <a href="#parent-inquiry-form" className="btn-primary">
                Send WhatsApp Inquiry →
              </a>
              <Link to="/tutor" className="btn-secondary">
                Switch to Tutor Page
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-num">2,500+</div>
                <div className="stat-label">Active Tutors</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">8,000+</div>
                <div className="stat-label">Happy Students</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">4.9★</div>
                <div className="stat-label">Avg. Rating</div>
              </div>
            </div>
          </div>

          <div className="hero-right-form">
            <ParentInquiryCard />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="hiw" id="how-it-works">
        <div className="hiw-inner">
          <div className="hiw-header">
            <span className="section-tag">How It Works</span>
            <h2 className="section-title">Simple. Fast. <span className="italic">Effective.</span></h2>
            <p className="section-desc">Get started in under 2 minutes — whether you&apos;re looking for a tutor or offering tuition services.</p>
          </div>
          <div className="hiw-steps">
            <div className="step-card">
              <div className="step-num">01</div>
              <span className="step-icon">📝</span>
              <div className="step-title">Send Quick Inquiry</div>
              <p className="step-text">Share your name, phone number, and class in seconds via WhatsApp — no sign-up needed.</p>
            </div>
            <div className="step-card">
              <div className="step-num">02</div>
              <span className="step-icon">🔍</span>
              <div className="step-title">Personal Matching</div>
              <p className="step-text">Our team calls you to understand your subject, area, and timing preferences and picks the best tutor.</p>
            </div>
            <div className="step-card">
              <div className="step-num">03</div>
              <span className="step-icon">🤝</span>
              <div className="step-title">Connect &amp; Learn</div>
              <p className="step-text">Get introduced to verified tutors in your area and begin home classes within 24 hours.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section" id="pricing">
        <div className="pricing-inner">
          <div className="pricing-header">
            <span className="section-tag" style={{ color: '#F5954A' }}>Pricing</span>
            <h2 className="section-title" style={{ color: '#fff' }}>Transparent &amp; <span className="italic">Fair</span></h2>
            <p className="section-desc" style={{ color: 'rgba(255,255,255,0.6)', margin: '0 auto' }}>No hidden charges. Students always free. Tutors can apply directly on WhatsApp.</p>
          </div>
          <div className="pricing-cards">
            <div className="price-card price-card-student">
              <span className="price-icon">📚</span>
              <div className="price-title">For Students &amp; Parents</div>
              <div className="price-sub">Find the perfect home tutor</div>
              <div className="price-amount">
                <div className="price-num">FREE</div>
                <div className="price-per">Always free, no hidden charges</div>
              </div>
              <ul className="price-features">
                <li><span className="check">✓</span> Instant WhatsApp inquiry</li>
                <li><span className="check">✓</span> Verified tutors across Delhi NCR</li>
                <li><span className="check">✓</span> Team-assisted tutor matching</li>
                <li><span className="check">✓</span> Demo class support</li>
              </ul>
              <a href="#parent-inquiry-form" className="btn-card-student">Send Free Inquiry →</a>
            </div>
            <div className="price-card price-card-teacher">
              <span className="price-icon">🎓</span>
              <div className="price-title">For Tutors</div>
              <div className="price-sub">Grow your tutoring business</div>
              <div className="price-amount">
                <div className="price-num">50%</div>
                <div className="price-per">of the first month&apos;s fees</div>
              </div>
              <ul className="price-features">
                <li><span className="check">✓</span> Direct WhatsApp onboarding</li>
                <li><span className="check">✓</span> Genuine student inquiries in your area</li>
                <li><span className="check">✓</span> Classes 1–12, College &amp; Competitive</li>
                <li><span className="check">✓</span> Dedicated coordinator support</li>
              </ul>
              <Link to="/tutor" className="btn-card-teacher">Apply as Tutor →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="subjects" id="subjects">
        <div className="subjects-inner">
          <div className="subjects-header">
            <div>
              <span className="section-tag">Subjects</span>
              <h2 className="section-title">Every Subject, <span className="italic">Covered</span></h2>
            </div>
          </div>
          <div className="subject-grid">
            {[
              { icon: '📐', name: 'Mathematics', level: 'Class 1 – 12 & Beyond' },
              { icon: '🔬', name: 'Science', level: 'Physics, Chemistry, Biology' },
              { icon: '📖', name: 'English', level: 'Grammar, Literature, Writing' },
              { icon: '💻', name: 'Computer Science', level: 'Programming & IT' },
              { icon: '🌍', name: 'Social Studies', level: 'History, Geography, Civics' },
              { icon: '🗣️', name: 'Hindi', level: 'Language & Literature' },
              { icon: '📊', name: 'Commerce', level: 'Accounts, Economics, Business' },
              { icon: '✏️', name: 'All Subjects', level: 'Complete Home Tuition' },
            ].map((s) => (
              <div className="subject-card" key={s.name}>
                <span className="subject-icon">{s.icon}</span>
                <div className="subject-name">{s.name}</div>
                <div className="subject-level">{s.level}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why" id="why-us">
        <div className="why-inner">
          <div className="why-visual">
            <div className="why-big-card">
              <div className="why-card-quote">&quot;</div>
              <p className="why-card-text">My son&apos;s math grades improved from C to A+ in just 2 months. The tutor was patient, qualified, and truly dedicated.</p>
              <div className="why-card-author">
                <div className="why-avatar">👩</div>
                <div>
                  <div className="why-author-name" style={{ color: '#fff' }}>Priya Sharma</div>
                  <div className="why-author-role">Parent, South Delhi</div>
                </div>
              </div>
            </div>
            <div className="why-float-stat">
              <div className="why-float-num">98%</div>
              <div className="why-float-label">Satisfaction Rate</div>
            </div>
          </div>
          <div>
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">Built for <span className="italic">Trust</span></h2>
            <p className="section-desc" style={{ marginBottom: 32 }}>Every aspect of our service is designed to ensure quality, safety, and results.</p>
            <ul className="why-points">
              <li className="why-point">
                <div className="why-point-icon">✅</div>
                <div>
                  <div className="why-point-title">Verified Tutors Only</div>
                  <p className="why-point-text">Every tutor undergoes qualification checks and personal screening by our team.</p>
                </div>
              </li>
              <li className="why-point">
                <div className="why-point-icon">⚡</div>
                <div>
                  <div className="why-point-title">24-Hour Matching</div>
                  <p className="why-point-text">Get connected with relevant tutors within 24 hours of sending your WhatsApp inquiry.</p>
                </div>
              </li>
              <li className="why-point">
                <div className="why-point-icon">🎯</div>
                <div>
                  <div className="why-point-title">Personal Coordinator</div>
                  <p className="why-point-text">Our team confirms your subject, location, board, and timing needs personally.</p>
                </div>
              </li>
              <li className="why-point">
                <div className="why-point-icon">🛡️</div>
                <div>
                  <div className="why-point-title">100% Safe &amp; Reliable</div>
                  <p className="why-point-text">Your contact details are kept private and shared only for arranging your tuition.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="cta-banner-inner">
          <h2 className="cta-banner-title">Ready to Transform Your Learning?</h2>
          <p className="cta-banner-desc">Send a quick inquiry on WhatsApp or apply as a tutor in under 2 minutes.</p>
          <div className="cta-banner-btns">
            <a href="#parent-inquiry-form" className="btn-white">Find a Tutor Now</a>
            <Link to="/tutor" className="btn-white-outline">Apply as Tutor</Link>
          </div>
        </div>
      </section>

      <LandingFooter />
    </>
  );
}
