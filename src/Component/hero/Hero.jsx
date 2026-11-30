import "./Hero.css"
function Hero() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <div className="row align-items-center">
            { /*  Left Content  */ }
            <div className="col-lg-6 text-white">
              <h1 className="hero-title">
                Paste the Job Description.
                <br />
                Optimize Your Resume Instantly.
              </h1>
              <p className="hero-subtitle mt-3 text-white">
                Our smart resume analyzer compares your resume with real job descriptions
                and provides personalized suggestions to improve your shortlist chances.
              </p>
              <div className="mt-4">
                <a to="/" className="btn btn-primary btn-lg me-3 px-4">
                  Start Optimizing
                </a>
                <a to="/" className="btn btn-outline-light btn-lg px-4">
                  How It Works
                </a>
              </div>
            </div>
            { /*  Right Side Empty (Image already part of background)  */ }
            <div className="col-lg-6"></div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Hero;
