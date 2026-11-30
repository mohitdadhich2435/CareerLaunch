import "./Offer.css";
import { FaFileAlt, FaChartLine, FaBullseye, FaBriefcase } from "react-icons/fa";

function Offer() {
  return (
    <section className="offer-section">
      <div className="container">

        <div className="text-center mb-5">
          <span className="offer-tag">
            WHAT WE OFFER
          </span>

          <h2 className="offer-title">
            Powerful Career Tools
          </h2>

          <p className="offer-subtitle">
            Everything students need to improve resumes,
            discover opportunities, and build successful careers.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6 col-lg-3">
            <div className="offer-card">
              <FaFileAlt className="offer-icon" />

              <h4>Resume Analysis</h4>

              <p>
                Analyze resumes and identify
                areas for improvement.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="offer-card">
              <FaChartLine className="offer-icon" />

              <h4>ATS Score</h4>

              <p>
                Measure resume compatibility
                with job descriptions.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="offer-card">
              <FaBullseye className="offer-icon" />

              <h4>Skill Gap Detection</h4>

              <p>
                Identify missing skills
                required by employers.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="offer-card">
              <FaBriefcase className="offer-icon" />

              <h4>Job Discovery</h4>

              <p>
                Find opportunities matching
                your profile and skills.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Offer;