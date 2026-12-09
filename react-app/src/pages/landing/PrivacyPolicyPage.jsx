import InfoPageLayout from '../../components/layout/InfoPageLayout';
import { BRAND_NAME, WHATSAPP_DISPLAY } from '../../config/contact';

const SECTIONS = [
  {
    heading: '1. Information We Collect',
    paragraphs: [
      `When you submit an inquiry or tutor application on ${BRAND_NAME}, the form prepares a WhatsApp message containing only the details you enter:`,
    ],
    bullets: [
      'For Parents & Students: Your name, phone number, student class, and optional subjects.',
      'For Tutors: Your full name, email address, mobile number, locality/address, teaching experience, preferred classes, short bio, and resume.',
    ],
  },
  {
    heading: '2. How Your Information Is Used',
    paragraphs: [
      `We use the details you send over WhatsApp solely to coordinate home tuition matches in Delhi NCR:`,
    ],
    bullets: [
      'Contacting parents to confirm subject, area, and schedule requirements and arrange demo classes.',
      'Reviewing tutor qualifications and matching tutors with relevant local student inquiries.',
      'Communicating updates, feedback, and placement confirmations.',
    ],
  },
  {
    heading: '3. Data Sharing & Confidentiality',
    paragraphs: [
      `We do not sell, rent, or publicly publish your phone number, address, or resume. Contact details between a parent and a prospective tutor are shared strictly to schedule and conduct home tuition sessions.`,
    ],
  },
  {
    heading: '4. Your Choices & Removal Requests',
    paragraphs: [
      `Because inquiries are submitted directly by you through WhatsApp, no public user profile or password account is created on this website. If you ever want us to stop contacting you or remove your previously shared tutor details from our records, message or call us at ${WHATSAPP_DISPLAY}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <InfoPageLayout
      title="Privacy Policy"
      subtitle={`How ${BRAND_NAME} handles parent inquiries and tutor details shared through our website and WhatsApp.`}
      updatedAt="December 2026"
      sections={SECTIONS}
    />
  );
}
