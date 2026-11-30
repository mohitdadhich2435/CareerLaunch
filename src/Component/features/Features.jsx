import "./Features.css"
function Features() {
  return (
    <>
      <section className ="features-section py-5 text-white" id="features">
        <div className ="container text-center">
          <h2 className ="fw-bold mb-5">Powerful Features</h2>
          <div className ="row g-4">
            <div className ="col-md-4">
              <div className ="feature-card p-4">
                <h4>📊 ATS Score</h4>
                <p>Get instant compatibility score based on job description.</p>
              </div>
            </div>
            <div className ="col-md-4">
              <div className ="feature-card p-4">
                <h4>🔍 Keyword Match</h4>
                <p>Analyze important keywords missing from your resume.</p>
              </div>
            </div>
            <div className ="col-md-4">
              <div className ="feature-card p-4">
                <h4>⚡ Skill Gap Detection</h4>
                <p>Identify missing skills required for the job role.</p>
              </div>
            </div>
            <div className ="col-md-4">
              <div className ="feature-card p-4">
                <h4>🛠 Resume Suggestions</h4>
                <p>Smart suggestions to improve resume structure and content.</p>
              </div>
            </div>
            <div className ="col-md-4">
              <div className ="feature-card p-4">
                <h4>🎯 Job-Specific Optimization</h4>
                <p>Tailor your resume uniquely for each job you apply to.</p>
              </div>
            </div>
            <div className ="col-md-4">
              <div className ="feature-card p-4">
                <h4>📈 Instant Analysis</h4>
                <p>Fast and accurate results in seconds.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default Features;