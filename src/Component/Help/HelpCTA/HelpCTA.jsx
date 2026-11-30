import "./HelpCTA.css";
import { Link } from "react-router-dom";

import { FaHeadset, FaEnvelope, FaArrowRight } from "react-icons/fa6";

function HelpCTA() {
  return (
    <section className="help-cta">
      <div className="container">
        <div className="help-cta-card">
          <div className="cta-icon">
            <FaHeadset />
          </div>
          <span className="section-tag">
            STILL NEED HELP?
          </span>
          <h2>
            Can't Find The Answer You're Looking For?
          </h2>
          <p>
            Our support team is always ready to help you with
            resume analysis, ATS reports, account issues,
            and any questions about CareerLaunch.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="primary-btn" >
              Contact Support
              <FaArrowRight />
            </Link>
            <a href="mailto:support@careerlaunch.com" className="secondary-btn" >
              <FaEnvelope />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HelpCTA;