import "./DemoSection.css"
function DemoSection() {
  return (
    <>
      <section className="demo-section py-5 text-white" id="demo">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Try Resume Analyzer Demo</h2>
            <p className="text-light">Paste job description and upload resume to see compatibility score.</p>
          </div>
          <div className="row g-4">
            { /*   Job Description */}
            <div className="col-lg-6">
              <div className="demo-card p-4">
                <label className="mb-2 fw-semibold">Job Description</label>
                <textarea className="form-control" rows="5" placeholder="Paste job description here..."></textarea>
              </div>
            </div>
            { /*   Resume Upload */}
            <div className="col-lg-6">
              <div className="demo-card p-4">
                <label className="mb-2 fw-semibold">Upload Resume</label>
                <input type="file" className="form-control mb-3" />
                <button className="btn btn-primary w-100">
                  Analyze Resume
                </button>
                { /*   Result Box */}
                <div className="result-box mt-4 d-none" id="resultBox">
                  <h5>Compatibility Score</h5>
                  <div className="progress mb-3">
                    <div className="progress-bar bg-success" style={{ width: "78%" }}>78%</div>
                  </div>
                  <p className="small">Missing Skills: API Integration, Git</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default DemoSection;