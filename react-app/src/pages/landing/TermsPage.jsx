import InfoPageLayout from '../../components/layout/InfoPageLayout';
import { BRAND_NAME, WHATSAPP_DISPLAY } from '../../config/contact';

const SECTIONS = [
  {
    heading: '1. Service Overview',
    paragraphs: [
      `${BRAND_NAME} acts as a home tuition coordination service connecting parents/students with independent private tutors across Delhi NCR.`,
    ],
  },
  {
    heading: '2. Terms for Parents & Students',
    bullets: [
      'Submitting a tuition inquiry on our website is free of charge.',
      'Parents agree to provide accurate contact information and class requirements so our team can assign a suitable tutor.',
      'Families and tutors should communicate clearly regarding demo sessions, schedules, safety, and monthly fee expectations before confirming regular classes.',
    ],
  },
  {
    heading: '3. Terms for Tutors',
    bullets: [
      'Tutors must submit truthful academic qualifications, teaching experience, address, and resume details.',
      'Service Fee: Once a tuition placement is confirmed through our coordination, tutors agree to the standard commission of 50% of the first month’s tuition fees.',
      'Tutors are expected to maintain punctuality, professionalism, and respectful conduct with students and families at all times.',
    ],
  },
  {
    heading: '4. Modifications & Contact',
    paragraphs: [
      `${BRAND_NAME} may update these Terms and Conditions from time to time as our platform evolves. For any questions or clarifications, please contact our team at ${WHATSAPP_DISPLAY}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <InfoPageLayout
      title="Terms & Conditions"
      subtitle={`Service guidelines for parents, students, and tutors using ${BRAND_NAME}.`}
      updatedAt="December 2026"
      sections={SECTIONS}
    />
  );
}
