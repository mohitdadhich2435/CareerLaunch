import "./WhyChoose.css";

import { FaBullseye, FaSearchengin, FaBolt, FaArrowTrendUp } from "react-icons/fa6";

function WhyChoose() {
  return (
    <section className="why-section">
      <div className="container">

        <div className="text-center section-header">
          <span className="section-tag">
            WHY CHOOSE US
          </span>

          <h2 className="section-title">
            Why Students Trust CareerLaunch
          </h2>

          <p className="section-subtitle">
            Our platform helps students identify weaknesses,
            improve resumes, and maximize their chances of
            getting shortlisted.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="why-card">

              <FaBullseye className="why-icon" />

              <h4>Accurate ATS Matching</h4>

              <p>
                Compare your resume against real job
                descriptions and understand how well
                your profile aligns with employer requirements.
              </p>

            </div>
          </div>

          <div className="col-md-6">
            <div className="why-card">

              <FaSearchengin className="why-icon" />

              <h4>Skill Gap Detection</h4>

              <p>
                Discover missing skills, keywords,
                and qualifications that may be preventing
                you from getting shortlisted.
              </p>

            </div>
          </div>

          <div className="col-md-6">
            <div className="why-card">

              <FaBolt className="why-icon" />

              <h4>Instant Feedback</h4>

              <p>
                Receive detailed resume insights
                and recommendations within seconds
                without manual review.
              </p>

            </div>
          </div>

          <div className="col-md-6">
            <div className="why-card">

              <FaArrowTrendUp className="why-icon" />

              <h4>Resume Improvement</h4>

              <p>
                Get practical suggestions to improve
                your resume and increase your chances
                of landing interviews.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChoose;