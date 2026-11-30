import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import "./EmailVerification.css";

function EmailVerification() {
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [verified, setVerified] = useState(false);
  const [checking, setChecking] = useState(true);
  const [resending, setResending] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Get email passed from Register page
  useEffect(() => {
    const registeredEmail = location.state?.email;

    if (registeredEmail) {
      setEmail(registeredEmail);
    }

    checkVerification();
  }, [location.state]);

  // Check whether Supabase has verified the user's email
  const checkVerification = async () => {
    setChecking(true);
    setError("");
    setMessage("");

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      setError(error.message);
      setChecking(false);
      return;
    }

    if (user?.email_confirmed_at) {
      setVerified(true);
    } else {
      setVerified(false);
    }

    if (user?.email) {
      setEmail(user.email);
    }

    setChecking(false);
  };

  // Resend confirmation email
  const handleResend = async () => {
    if (!email) {
      setError("Email address not found.");
      return;
    }

    setResending(true);
    setError("");
    setMessage("");

    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email,
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage("Verification email has been sent again.");
    }

    setResending(false);
  };

  return (
    <div className="verification-page">
      <div className="verification-card">

        {checking ? (
          <>
            <div className="verification-icon">
              ⏳
            </div>

            <h2>Checking Verification...</h2>

            <p>
              Please wait while we check your email verification status.
            </p>
          </>
        ) : verified ? (
          <>
            <div className="success-icon">
              ✓
            </div>

            <h2>Email Verified!</h2>

            <p>
              Your email has been successfully verified.
            </p>

            <Link to="/login" className="login-btn">
              Continue to Login
            </Link>
          </>
        ) : (
          <>
            <div className="verification-icon">
              ✉️
            </div>

            <h2>Check Your Email</h2>

            <p>
              We have sent a verification link to:
            </p>

            {email && (
              <strong className="verification-email">
                {email}
              </strong>
            )}

            <p>
              Please open your email and click
              <strong> "Confirm email address" </strong>
              to verify your account.
            </p>

            {error && (
              <div className="error-message" role="alert">
                {error}
              </div>
            )}

            {message && (
              <div className="success-message" role="status">
                {message}
              </div>
            )}

            <button
              type="button"
              className="verify-btn"
              onClick={checkVerification}
            >
              Check Verification Status
            </button>

            <button
              type="button"
              className="resend-btn"
              onClick={handleResend}
              disabled={resending}
            >
              {resending ? "Sending..." : "Resend Verification Email"}
            </button>

            <div className="verification-login">
              <Link to="/login">
                Back to Login
              </Link>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default EmailVerification;