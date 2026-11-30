import "./HowItWorkAbout.css";

import {
  FaClipboardList,
  FaFileUpload,
  FaRobot,
  FaChartPie,
} from "react-icons/fa";

function HowItWorkAbout() {
  return (
    <section className="how-it-works-section">
      <div className="container">

        <div className="section-header text-center">
          <span className="section-tag">
            HOW IT WORKS
          </span>

          <h2 className="section-title">
            Analyze Your Resume In 4 Simple Steps
          </h2>

          <p className="section-subtitle">
            Upload your resume, compare it with a job description,
            and receive actionable insights to improve your chances
            of getting shortlisted.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6 col-lg-3">
            <div className="step-card">
              <div className="step-number">01</div>

              <FaClipboardList className="step-icon" />

              <h4>Paste Job Description</h4>

              <p>
                Copy and paste the job description
                you want to apply for.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="step-card">
              <div className="step-number">02</div>

              <FaFileUpload className="step-icon" />

              <h4>Upload Resume</h4>

              <p>
                Upload your resume in PDF
                or DOC format.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="step-card">
              <div className="step-number">03</div>

              <FaRobot className="step-icon" />

              <h4>AI Analysis</h4>

              <p>
                Our system compares your resume
                with the job requirements.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="step-card">
              <div className="step-number">04</div>

              <FaChartPie className="step-icon" />

              <h4>Get Results</h4>

              <p>
                Receive ATS score, missing skills,
                and improvement suggestions.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorkAbout;