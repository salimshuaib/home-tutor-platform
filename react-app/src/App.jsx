import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/landing/HomePage';
import TutorInquiryPage from './pages/landing/TutorInquiryPage';
import AboutPage from './pages/landing/AboutPage';
import PrivacyPolicyPage from './pages/landing/PrivacyPolicyPage';
import TermsPage from './pages/landing/TermsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tutor" element={<TutorInquiryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
