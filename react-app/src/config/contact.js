export const BRAND_NAME = 'Prodigy Home Tutors';
export const WHATSAPP_NUMBER = '919643061442';
export const WHATSAPP_DISPLAY = '+91 96430 61442';

export const CLASS_OPTIONS = [
  'Nursery – KG',
  'Class 1 – 5',
  'Class 6 – 8',
  'Class 9 – 10',
  'Class 11 – 12',
  'College / Graduation',
  'Competitive Exams (JEE / NEET / CUET)',
  'Other',
];

export const SUBJECT_OPTIONS = [
  'Mathematics',
  'Science',
  'English',
  'Physics',
  'Chemistry',
  'Biology',
  'Commerce / Accounts',
  'Computer Science',
  'Social Studies',
  'Hindi',
  'All Subjects',
];

export const EXPERIENCE_OPTIONS = [
  'Fresher (< 1 year)',
  '1 – 2 years',
  '3 – 5 years',
  '5 – 10 years',
  '10+ years',
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function normalizePhoneDigits(value) {
  return value.replace(/\D/g, '');
}
