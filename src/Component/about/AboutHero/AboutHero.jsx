import "./AboutHero.css"
import { Link } from "react-router-dom";
function AboutHero() {
  return (
    <>
      <section className="about-hero">
        <div className="container text-center">
          <h1 className="about-label">
            About CareerLaunch
          </h1>
          <p className="about-subtitle">
            Helping students build stronger careers through smart resume analysis, skill insights, and job opportunities.
          </p>
          <Link to="/register" className="btn btn-primary btn-lg mt-3">
            Get Started
          </Link>
        </div>
      </section>
    </>
  )
}
export default AboutHero;