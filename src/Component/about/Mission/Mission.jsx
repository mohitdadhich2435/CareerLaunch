import "./Mission.css"
import { Link } from "react-router-dom"
function Mission() {
  return (
    <section className="mission-section">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6">
            <img
              src="/mission.png"
              alt="Mission"
              className="img-fluid"
            />
          </div>

          {/* Right Side */}
          <div className="col-lg-6">

            <span className="mission-tag">
            </span>

            <h2 className="mission-title">
              Our Mission
            </h2>

            <p>
              CareerLaunch aims to bridge the gap...
            </p>

            <p>
              We help students identify skill gaps...
            </p>

            {/* 3 Boxes */}
            <div className="row mt-5">

              <div className="col-md-4">
                <div className="mission-card">
                  
                  <h5>🎯<br />Empower</h5>
                  <p>
                    Empowering students to achieve
                    their career goals.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="mission-card">
                  <h5>📈 <br />Improve</h5>
                  <p>
                    Improving employability through
                    data-driven insights.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="mission-card">
                  <h5>👥 <br />Connect</h5>
                  <p>
                    Connecting students with the
                    right opportunities.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
export default Mission;