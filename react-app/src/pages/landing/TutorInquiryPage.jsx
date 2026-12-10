import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Upload, CheckCircle2, FileText, ArrowLeft } from 'lucide-react';
import LandingNav from '../../components/layout/LandingNav';
import LandingFooter from '../../components/layout/LandingFooter';
import SelectDropdown from '../../components/inquiry/SelectDropdown';
import {
  CLASS_OPTIONS,
  EXPERIENCE_OPTIONS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  normalizePhoneDigits,
} from '../../config/contact';

export default function TutorInquiryPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    experience: '',
    bio: '',
    resumeLink: '',
  });
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [resumeFile, setResumeFile] = useState(null);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    document.title = 'Prodigy Home Tutors — Apply as a Home Tutor';
  }, []);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleClass(cls) {
    setSelectedClasses((prev) =>
      prev.includes(cls) ? prev.filter((item) => item !== cls) : [...prev, cls]
    );
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0] || null;
    setResumeFile(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const cleanName = form.fullName.trim();
    const cleanEmail = form.email.trim();
    const digits = normalizePhoneDigits(form.mobile);
    const cleanAddress = form.address.trim();
    const cleanBio = form.bio.trim();
    const cleanResumeLink = form.resumeLink.trim();

    if (!cleanName) {
      setError('Please enter your full name.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!cleanAddress) {
      setError('Please enter your address / locality in Delhi NCR.');
      return;
    }
    if (!form.experience) {
      setError('Please select your teaching experience.');
      return;
    }
    if (selectedClasses.length === 0) {
      setError('Please select at least one class you are interested in teaching.');
      return;
    }
    if (!cleanBio) {
      setError('Please add a short bio about yourself and your subjects.');
      return;
    }
    if (!resumeFile && !cleanResumeLink) {
      setError('Please attach your resume file or paste a resume link.');
      return;
    }

    const resumeSummary = [
      resumeFile ? `${resumeFile.name} (Will attach in WhatsApp chat)` : null,
      cleanResumeLink || null,
    ]
      .filter(Boolean)
      .join(' | ');

    const message = [
      '*Prodigy Home Tutors — New Tutor Application*',
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Mobile: ${form.mobile.trim()}`,
      `Address: ${cleanAddress}`,
      `Experience: ${form.experience}`,
      `Classes Interested In: ${selectedClasses.join(', ')}`,
      `Bio: ${cleanBio}`,
      `Resume: ${resumeSummary}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function handleReset() {
    setForm({
      fullName: '',
      email: '',
      mobile: '',
      address: '',
      experience: '',
      bio: '',
      resumeLink: '',
    });
    setSelectedClasses([]);
    setResumeFile(null);
    setError('');
    setSubmittedUrl('');
  }

  return (
    <>
      <LandingNav />

      <section className="hero tutor-hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        <div className="tutor-hero-inner">
          <div className="tutor-hero-intro">
            <Link to="/" className="tutor-back-link">
              <ArrowLeft size={16} />
              Looking for a Home Tutor? Switch to Parent Inquiry
            </Link>

            <div className="hero-badge">
              <div className="hero-badge-dot" />
              <span>Prodigy Home Tutors • Direct WhatsApp</span>
            </div>

            <h1 className="hero-title">
              Teach with <span className="accent">Prodigy Home Tutors</span>
            </h1>

            <p className="hero-desc">
              Share your profile, teaching experience, preferred classes, and resume directly on our
              WhatsApp ({WHATSAPP_DISPLAY}). Our team reviews applications personally and connects you
              with genuine home tuition inquiries across Delhi NCR.
            </p>

            <a href="#tutor-application-form" className="btn-primary tutor-mobile-jump">
              Fill Tutor Application Form ↓
            </a>

            <div className="tutor-checklist">
              <div className="tutor-check-item">
                <span>01</span>
                <div>
                  <strong>Direct Team Review</strong>
                  <p>No complicated portals — submit once and speak directly with our coordinator.</p>
                </div>
              </div>
              <div className="tutor-check-item">
                <span>02</span>
                <div>
                  <strong>Targeted Local Matches</strong>
                  <p>We match you by your address, subjects, and preferred classes.</p>
                </div>
              </div>
              <div className="tutor-check-item">
                <span>03</span>
                <div>
                  <strong>Fast Onboarding</strong>
                  <p>Keep your resume handy to attach right inside the WhatsApp chat.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="inquiry-card tutor-form-card" id="tutor-application-form">
            <div className="inquiry-card-top">
              <div>
                <span className="path-card-tag tag-pro">★ Tutor Application</span>
                <h2 className="inquiry-card-title">Submit Your Tutor Details</h2>
                <p className="inquiry-card-sub">
                  All details are formatted and sent straight to our official WhatsApp.
                </p>
              </div>
            </div>

            {submittedUrl ? (
              <div className="inquiry-success-box">
                <div className="inquiry-success-icon">
                  <CheckCircle2 size={34} />
                </div>
                <h3>Tutor Details Ready for WhatsApp!</h3>
                <p>
                  {resumeFile
                    ? `WhatsApp has opened with your details. Don't forget to attach "${resumeFile.name}" directly in the chat before pressing Send.`
                    : 'Click below if WhatsApp did not open automatically.'}
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={18} />
                  Open WhatsApp &amp; Send
                </a>
                <button type="button" className="inquiry-reset-btn" onClick={handleReset}>
                  Edit or Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {error && (
                  <div className="error-message" style={{ display: 'block' }}>
                    {error}
                  </div>
                )}

                <div className="inquiry-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="tutor-name">
                      Full Name <span className="inquiry-req">*</span>
                    </label>
                    <input
                      id="tutor-name"
                      type="text"
                      className="form-input"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="tutor-email">
                      Email Address <span className="inquiry-req">*</span>
                    </label>
                    <input
                      id="tutor-email"
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="inquiry-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="tutor-mobile">
                      Mobile Number <span className="inquiry-req">*</span>
                    </label>
                    <input
                      id="tutor-mobile"
                      type="tel"
                      className="form-input"
                      placeholder="+91 98XXXXXXXX"
                      value={form.mobile}
                      onChange={(e) => updateField('mobile', e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="tutor-experience">
                      Experience <span className="inquiry-req">*</span>
                    </label>
                    <SelectDropdown
                      id="tutor-experience"
                      value={form.experience}
                      onChange={(val) => updateField('experience', val)}
                      options={EXPERIENCE_OPTIONS}
                      placeholder="Select Experience"
                      alignRight
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="tutor-address">
                    Address / Locality <span className="inquiry-req">*</span>
                  </label>
                  <input
                    id="tutor-address"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Rohini Sector 7, South Extension, Dwarka"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Classes Interested in Teaching <span className="inquiry-req">*</span>
                  </label>
                  <div className="inquiry-pills">
                    {CLASS_OPTIONS.map((cls) => {
                      const active = selectedClasses.includes(cls);
                      return (
                        <button
                          key={cls}
                          type="button"
                          className={`inquiry-pill ${active ? 'active' : ''}`}
                          onClick={() => toggleClass(cls)}
                        >
                          {cls}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="tutor-bio">
                    Bio &amp; Subjects You Teach <span className="inquiry-req">*</span>
                  </label>
                  <textarea
                    id="tutor-bio"
                    className="form-input inquiry-textarea"
                    placeholder="Briefly describe your qualifications, subjects you teach, and teaching style..."
                    value={form.bio}
                    onChange={(e) => updateField('bio', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="tutor-resume">
                    Resume <span className="inquiry-req">*</span>
                  </label>
                  <label htmlFor="tutor-resume" className="resume-picker">
                    <input
                      id="tutor-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      hidden
                      onChange={handleFileChange}
                    />
                    {resumeFile ? (
                      <div className="resume-selected">
                        <FileText size={18} />
                        <span>{resumeFile.name}</span>
                      </div>
                    ) : (
                      <div className="resume-placeholder">
                        <Upload size={18} />
                        <span>Click to select Resume (PDF / DOC / DOCX)</span>
                      </div>
                    )}
                  </label>

                  <input
                    type="url"
                    className="form-input"
                    style={{ marginTop: 10 }}
                    placeholder="Or paste Google Drive / Resume link (optional)"
                    value={form.resumeLink}
                    onChange={(e) => updateField('resumeLink', e.target.value)}
                  />
                  <p className="inquiry-note">
                    <span>
                      Note: WhatsApp opens with your text details pre-filled — please attach your
                      selected resume file directly in the WhatsApp chat before sending.
                    </span>
                  </p>
                </div>

                <button type="submit" className="btn-whatsapp">
                  <MessageCircle size={18} />
                  Send Tutor Details on WhatsApp
                  <ArrowRight size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <LandingFooter />
    </>
  );
}
