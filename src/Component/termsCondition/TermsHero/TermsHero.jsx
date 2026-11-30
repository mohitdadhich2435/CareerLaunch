import "./TermsHero.css";
import { FaScaleBalanced, FaFileContract, FaHandshake, FaCheck, FaRegCalendar } from "react-icons/fa6";

function TermsHero() {
  return (
    <section className="terms-hero">
      <div className="container">
        <div className="terms-hero-grid">
          <div className="terms-hero-content">
            <span className="terms-badge">
              <FaScaleBalanced /> TERMS & CONDITIONS
            </span>
            <h1>Terms of Service</h1>
            <p>
              These Terms & Conditions govern your access to and use of CareerLaunch. 
              Please read them carefully before using our platform.
            </p>
            <div className="terms-updated">
              <span className="updated-icon">
                <FaRegCalendar />
              </span>
              Last Updated : 21 June 2026
            </div>
          </div>

          <div className="terms-hero-visual">
            <div className="floating-badge badge-handshake">
              <FaHandshake />
            </div>
            <div className="doc-outer">
              <div className="doc-icon">
                <FaFileContract />
              </div>
            </div>
            <div className="floating-badge badge-check">
              <FaCheck />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default TermsHero;