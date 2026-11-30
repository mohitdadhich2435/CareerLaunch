import "./HelpHero.css";

import { FaQuestion, FaHeadset, FaRobot, FaFileLines } from "react-icons/fa6";

function HelpHero() {
  return (
    <section className="help-hero">
      {/* Floating Icons */}
      <div className="floating-icon icon-1">
        <FaQuestion />
      </div>
      <div className="floating-icon icon-2">
        <FaHeadset />
      </div>
      <div className="floating-icon icon-3">
        <FaRobot />
      </div>
      <div className="floating-icon icon-4">
        <FaFileLines />
      </div>
      {/* Hero Content */}
      <div className="container">
        <div className="help-content">
          <span className="help-badge">
            <span className="badge-plus">+</span> HELP CENTER <span className="badge-plus">+</span>
          </span>
          <h1>
            How Can We
            <span> Help You?</span>
          </h1>
          <p>
            Find answers to common questions, explore guides,
            and get support for Resume Analysis, ATS scoring,
            and your CareerLaunch account.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HelpHero;