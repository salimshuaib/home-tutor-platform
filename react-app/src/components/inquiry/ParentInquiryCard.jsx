import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import SelectDropdown from './SelectDropdown';
import {
  CLASS_OPTIONS,
  SUBJECT_OPTIONS,
  buildWhatsAppUrl,
  normalizePhoneDigits,
} from '../../config/contact';

export default function ParentInquiryCard() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const digits = normalizePhoneDigits(phone);

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!studentClass) {
      setError('Please select the student class.');
      return;
    }

    const subjectsText =
      selectedSubjects.length > 0
        ? selectedSubjects.join(', ')
        : 'Not specified (Team will confirm)';

    const message = [
      '*Prodigy Home Tutors — New Inquiry*',
      `Name: ${cleanName}`,
      `Phone: ${phone.trim()}`,
      `Student Class: ${studentClass}`,
      `Subjects: ${subjectsText}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function handleReset() {
    setName('');
    setPhone('');
    setStudentClass('');
    setSelectedSubjects([]);
    setError('');
    setSubmittedUrl('');
  }

  return (
    <div className="inquiry-card inquiry-card-white" id="parent-inquiry-form">
      <div className="inquiry-card-top">
        <div>
          <span className="path-card-tag tag-free">✓ Always Free</span>
          <h2 className="inquiry-card-title">Need a Home Tutor?</h2>
          <p className="inquiry-card-sub">
            Share 3 quick details and send your inquiry directly to our WhatsApp team.
          </p>
        </div>
      </div>

      {submittedUrl ? (
        <div className="inquiry-success-box">
          <div className="inquiry-success-icon">
            <CheckCircle2 size={34} />
          </div>
          <h3>WhatsApp Inquiry Ready!</h3>
          <p>
            If WhatsApp did not open automatically, click below to send your details to our team.
            We will reach out shortly to confirm any remaining preferences.
          </p>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <MessageCircle size={18} />
            Open WhatsApp Inquiry
          </a>
          <button type="button" className="inquiry-reset-btn" onClick={handleReset}>
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="error-message" style={{ display: 'block' }}>
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="parent-name">
              Your Name <span className="inquiry-req">*</span>
            </label>
            <input
              id="parent-name"
              type="text"
              className="form-input"
              placeholder="e.g. Priya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="inquiry-row">
            <div className="form-group">
              <label className="form-label" htmlFor="parent-phone">
                Phone Number <span className="inquiry-req">*</span>
              </label>
              <input
                id="parent-phone"
                type="tel"
                className="form-input"
                placeholder="+91 98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="parent-class">
                Student Class <span className="inquiry-req">*</span>
              </label>
              <SelectDropdown
                id="parent-class"
                value={studentClass}
                onChange={setStudentClass}
                options={CLASS_OPTIONS}
                placeholder="Select Class"
                alignRight
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="parent-subjects-trigger">
              Subjects <span className="inquiry-optional">(Optional)</span>
            </label>
            <SelectDropdown
              id="parent-subjects-trigger"
              value={selectedSubjects}
              onChange={setSelectedSubjects}
              options={SUBJECT_OPTIONS}
              placeholder="Select subject(s) — optional"
              multiple
            />

            <p className="inquiry-note">
              <Info size={14} />
              <span>
                You can leave this blank — our team will ask for subjects, area, and timing when
                we contact you.
              </span>
            </p>
          </div>

          <button type="submit" className="btn-whatsapp">
            <MessageCircle size={18} />
            Send Inquiry on WhatsApp
            <ArrowRight size={17} />
          </button>
        </form>
      )}

      <div className="inquiry-switch-bar">
        <span>Are you a Home Tutor looking for students?</span>
        <Link to="/tutor" className="inquiry-switch-link">
          Go to Tutor Page →
        </Link>
      </div>
    </div>
  );
}
