import { Link, useLocation } from 'react-router-dom';

export default function LandingNav() {
  const { pathname } = useLocation();
  const isTutorPage = pathname === '/tutor';

  return (
    <nav>
      <Link className="nav-logo" to="/">
        <img src="/assets/logo.png" alt="Prodigy Home Tutors" className="logo" />
        <div className="nav-logo-text">
          Prodigy <span>Home</span>
          <br />
          Tutors
        </div>
      </Link>
      <ul className="nav-links">
        <li><a href="/#how-it-works">How It Works</a></li>
        <li><a href="/#pricing">Pricing</a></li>
        <li><a href="/#subjects">Subjects</a></li>
        <li><a href="/#why-us">Why Us</a></li>
      </ul>
      <div className="nav-cta">
        <Link
          to="/"
          className={`btn-nav ${!isTutorPage ? 'btn-nav-fill' : 'btn-nav-outline'}`}
        >
          Need a Tutor
        </Link>
        <Link
          to="/tutor"
          className={`btn-nav ${isTutorPage ? 'btn-nav-fill' : 'btn-nav-outline'}`}
        >
          I Am a Tutor
        </Link>
        <Link to="/login" className="btn-nav btn-nav-outline">
          Log In
        </Link>
      </div>
    </nav>
  );
}
