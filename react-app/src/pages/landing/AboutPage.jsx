import InfoPageLayout from '../../components/layout/InfoPageLayout';
import { BRAND_NAME, WHATSAPP_DISPLAY } from '../../config/contact';

const SECTIONS = [
  {
    heading: `Who We Are`,
    paragraphs: [
      `${BRAND_NAME} is a dedicated home tuition service serving parents, students, and educators across Delhi NCR. Our mission is simple: help every student get patient, personalized, one-on-one academic support right in the comfort and safety of their home.`,
    ],
  },
  {
    heading: 'How Our Matching Works',
    paragraphs: [
      `Instead of making parents browse through endless unverified listings, we keep the process fast and human-assisted:`,
    ],
    bullets: [
      'Parents share just their name, phone number, and student class (plus optional subjects) directly through our WhatsApp inquiry form.',
      'Our coordination team reaches out promptly to understand exact subject needs, preferred timings, locality, and board (CBSE, ICSE, IB, or State Board).',
      'We shortlist and introduce verified tutors who match the student’s grade, subject focus, and area within 24 hours.',
    ],
  },
  {
    heading: 'Transparent & Fair Pricing',
    bullets: [
      'For Parents & Students: Completely free inquiry and tutor matching with zero hidden registration fees.',
      'For Tutors: Direct onboarding with a transparent fee of 50% of the first month’s tuition fees upon confirmed placement.',
    ],
  },
  {
    heading: 'Get in Touch',
    paragraphs: [
      `Whether you are looking for a reliable home tutor in Delhi NCR or you are an experienced educator interested in joining our network, reach out anytime via WhatsApp or phone at ${WHATSAPP_DISPLAY}.`,
    ],
  },
];

export default function AboutPage() {
  return (
    <InfoPageLayout
      title={`About ${BRAND_NAME}`}
      subtitle="Personal, verified home tuition across Delhi NCR — simple for parents and rewarding for dedicated tutors."
      sections={SECTIONS}
    />
  );
}
