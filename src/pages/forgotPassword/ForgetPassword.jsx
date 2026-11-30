import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaEnvelope, FaCheckCircle } from "react-icons/fa";
import "./ForgetPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = email.trim();

    if (!value) {
      setError("Email address is required.");
      setSubmitted(false);
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(value)) {
      setError("Please enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <main className="forgot-page">
      <section className="forgot-brand-panel">
        <div className="forgot-brand-content">
          <Link to="/" className="forgot-logo">
            Career<span>Launch</span>
          </Link>

          <div className="forgot-illustration" aria-hidden="true">
            <div className="forgot-orbit orbit-one" />
            <div className="forgot-orbit orbit-two" />
            <div className="forgot-shield">🔒</div>
            <div className="forgot-stars">✦</div>
          </div>

          <h1>Secure Your Career Journey</h1>
          <p>
            Reset your password and get back to discovering opportunities
            with CareerLaunch.
          </p>
        </div>
      </section>

      <section className="forgot-form-panel">
        <div className="forgot-card">
          {!submitted ? (
            <>
              <Link to="/login" className="forgot-back-link">
                <FaArrowLeft /> Back to Login
              </Link>

              <div className="forgot-icon"><FaEnvelope /></div>
              <h2>Forgot Password?</h2>
              <p className="forgot-description">
                No worries! Enter the email address linked to your account and
                we'll send you a password reset link.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="forgot-email">Email Address</label>
                <div className={`forgot-input ${error ? "has-error" : ""}`}>
                  <FaEnvelope />
                  <input
                    id="forgot-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your email"
                    autoComplete="email"
                    aria-invalid={Boolean(error)}
                  />
                </div>

                {error && <p className="forgot-error">{error}</p>}

                <button type="submit" className="forgot-submit">
                  Send Reset Link
                </button>
              </form>

              <p className="forgot-footer">
                Remember your password? <Link to="/login">Sign In</Link>
              </p>
            </>
          ) : (
            <div className="forgot-success">
              <div className="forgot-success-icon"><FaCheckCircle /></div>
              <h2>Reset Link Sent!</h2>
              <p>
                We've sent password reset instructions to{" "}
                <strong>{email.trim()}</strong>.
              </p>
              <p className="forgot-small-text">
                Check your inbox and follow the link to create a new password.
              </p>

              <Link to="/login" className="forgot-submit forgot-login-button">
                Back to Login
              </Link>

              <button
                type="button"
                className="forgot-resend"
                onClick={() => setSubmitted(false)}
              >
                Use a different email
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default ForgotPassword;