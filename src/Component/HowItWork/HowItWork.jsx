import "./HowItWork.css"
function HowItWork() {
  return (
    <>
      <section className="how-it-works py-5 text-white">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">How It Works</h2>
          <div className="row mt-4">
            <div className="col-md-4">
              <div className="process-box p-4">
                <h4>1️⃣ Paste Job Description</h4>
                <p>Copy and paste the job description you want to apply for.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="process-box p-4">
                <h4>2️⃣ Upload Your Resume</h4>
                <p>Upload your resume in PDF or DOC format.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="process-box p-4">
                <h4>3️⃣ Get Optimization Score</h4>
                <p>Receive compatibility score and smart improvement suggestions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default HowItWork;