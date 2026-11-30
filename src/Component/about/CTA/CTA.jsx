import "./CTA.css";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="cta-section">
      <div className="container">

        <div className="cta-box text-center">

          <span className="section-tag">
            GET STARTED
          </span>

          <h2 className="cta-title">
            Ready To Improve Your Resume?
          </h2>

          <p className="cta-description">
            Analyze your resume against real job descriptions,
            discover missing skills, and get actionable
            recommendations to increase your chances of
            getting shortlisted.
          </p>

          <div className="cta-buttons">

            <Link
              to="/register"
              className="btn btn-primary btn-lg"
            >
              Create Account
            </Link>

            <Link
              to="/login"
              className="btn btn-outline-primary btn-lg"
            >
              Start Analysis
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;