import "./PrivacyHero.css";
import { FaShieldHalved, FaLock, FaUser, FaCheck, FaRegCalendar } from "react-icons/fa6";

function PrivacyHero() {
  return (
    <section className="privacy-hero">
      <div className="container">
        <div className="privacy-hero-grid">
          <div className="privacy-hero-content">
            <span className="privacy-badge">
              <FaShieldHalved /> PRIVACY & SECURITY
            </span>
            <h1>Privacy Policy</h1>
            <p>
              We value your privacy and are committed to protecting
              your personal information and data.
            </p>
            <div className="privacy-updated">
              <span className="updated-icon"><FaRegCalendar /></span>
              Last Updated: 06 July 2026
            </div>
          </div>

          <div className="privacy-hero-visual">
            <div className="floating-badge badge-user"><FaUser /></div>
            <div className="shield-outer">
              <div className="shield-icon"><FaLock /></div>
            </div>
            <div className="floating-badge badge-check"><FaCheck /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrivacyHero;
