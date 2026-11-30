import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./ResetPassword.css";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      setError("Please fill in both password fields.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Frontend demo. Backend token/password API will be connected later.
    setError("");
    setSuccess(true);
  };

  if (success) {
    return (
      <main className="reset-page">
        <section className="reset-brand-panel">
          <div className="reset-brand-content">
            <Link to="/" className="reset-logo">Career<span>Launch</span></Link>
            <div className="reset-success-art">✓</div>
            <h1>Password Updated</h1>
            <p>Your CareerLaunch account is ready. Sign in with your new password.</p>
          </div>
        </section>

        <section className="reset-form-panel">
          <div className="reset-card reset-success-card">
            <div className="reset-success-badge">✓</div>
            <h2>Password Reset Successful</h2>
            <p>Your password has been changed successfully.</p>
            <Link to="/login" className="reset-submit reset-login-link">
              Continue to Login
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="reset-page">
      <section className="reset-brand-panel">
        <div className="reset-brand-content">
          <Link to="/" className="reset-logo">Career<span>Launch</span></Link>

          <div className="reset-lock-art" aria-hidden="true">
            <div className="reset-orbit reset-orbit-one" />
            <div className="reset-orbit reset-orbit-two" />
            <div className="reset-lock">🔐</div>
          </div>

          <h1>Create a New Password</h1>
          <p>Choose a strong password to keep your CareerLaunch account secure.</p>
        </div>
      </section>

      <section className="reset-form-panel">
        <div className="reset-card">
          <Link to="/login" className="reset-back-link">← Back to Login</Link>
          <div className="reset-icon">🔑</div>
          <h2>Reset Password</h2>
          <p className="reset-description">
            Enter your new password below. It must be at least 8 characters.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="new-password">New Password</label>
            <div className="reset-input">
              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                placeholder="Enter new password"
                autoComplete="new-password"
              />
              <button type="button" className="reset-eye"
                onClick={() => setShowPassword(v => !v)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label htmlFor="confirm-password">Confirm Password</label>
            <div className="reset-input">
              <input
                id="confirm-password"
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); setError(""); }}
                placeholder="Confirm new password"
                autoComplete="new-password"
              />
              <button type="button" className="reset-eye"
                onClick={() => setShowConfirm(v => !v)}>
                {showConfirm ? "Hide" : "Show"}
              </button>
            </div>

            <div className="password-rules">
              <span className={password.length >= 8 ? "valid" : ""}>
                {password.length >= 8 ? "✓" : "•"} At least 8 characters
              </span>
              <span className={password && password === confirmPassword ? "valid" : ""}>
                {password && password === confirmPassword ? "✓" : "•"} Passwords match
              </span>
            </div>

            {error && <p className="reset-error">{error}</p>}

            <button type="submit" className="reset-submit">Update Password</button>
          </form>

          <p className="reset-footer">
            Don't have a reset link? <Link to="/forgot-password">Request a new one</Link>
          </p>

          {token && <p className="reset-demo-token">Reset token detected. Backend verification will be added later.</p>}
        </div>
      </section>
    </main>
  );
}

export default ResetPassword;
