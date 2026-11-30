import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import { FaEye, FaEyeSlash, FaGoogle, FaRocket, FaArrowLeft } from "react-icons/fa";
import "./Login.css"
function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };
  const validateForm = () => {
    const nextErrors = {};
    if (!form.email.trim()) {
      nextErrors.email = "Email is Required.";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid E-mail address.";
    }
    if (!form.password) {
      nextErrors.password = "Password is Required.";
    }
    else if (form.password.length < 6) {
      nextErrors.password = "Password must be at Least 6 characters.";
    }
    return nextErrors;
  };
  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length !== 0) {
      return;
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });
    // Agar Supabase ne error diya
    if (error) {
      setErrors({
        general: error.message,
      });

      return;
    }
    // Login successful
    console.log("Login response:", data);

    const userRole = data.user?.user_metadata?.role;

    if (userRole === "student") {
      navigate("/studentdashboard");
    } else if (userRole === "hr") {
      navigate("/hrdashboard");
    } else {
      navigate("/");
    }

    // Remember Me
    if (rememberMe) {
      localStorage.setItem("career-launch-remember-me", "true");
    } else {
      localStorage.removeItem("career-launch-remember-me");
    }
  };
  return (
    <main className="auth-page">
      <div className="auth-shell">
        <section className="auth-showcase" aria-label="CareerLaunch Introduction">
          <Link to="/" className="auth-brand" aria-label="CareerLaunch Home">
            <span className="brand-icon"><FaRocket /></span>
            <span>Career<span>Launch</span></span>
          </Link>
          <div className="showcase-content">
            <span className="eyebrow">YOUR CAREER. OUR NEXT MOVE.</span>
            <h1>
              Launch Your Career
              <br />
              <span>With Confidence</span>
            </h1>
            <p>
              AI-powered insights and smart tools to help you build a stronger
              resume and get hired faster.
            </p>
          </div>
          <div className="rocket-scene" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="cloud cloud-one" />
            <div className="cloud cloud-two" />
            <div className="rocket-glow" />
            <div className="rocket"><FaRocket /></div>
            <div className="rocket-trail" />
            <div className="scene-dot dot-one" />
            <div className="scene-dot dot-two" />
            <div className="scene-dot dot-three" />
          </div>
          <div className="showcase-points">
            <span>✓ Smart resume insights</span>
            <span>✓ Career-focused tools</span>
          </div>
        </section>
        <section className="login-panel">
          <div className="mobile-brand">
            <Link to="/" className="auth-brand" aria-label="CareerLaunch home">
              <span className="brand-icon"><FaRocket /></span>
              <span>Career<span>Launch</span></span>
            </Link>
          </div>

          <div className="login-card">
            <Link to="/" className="back-link">
              <FaArrowLeft /> Back to CareerLaunch
            </Link>

            <div className="login-heading">
              <span className="login-icon"><FaRocket /></span>
              <h2>Welcome Back 👋</h2>
              <p>Sign in to continue to CareerLaunch</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="field-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={errors.email ? "input-error" : ""}
                />
                {errors.email && <small id="email-error" className="error-message">{errors.email}</small>}
              </div>

              <div className="field-group">
                <label htmlFor="password">Password</label>
                <div className="password-wrap">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    className={errors.password ? "input-error" : ""}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && <small id="password-error" className="error-message">{errors.password}</small>}
              </div>

              <div className="login-options">
                <label className="remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                  />
                  <span>Remember Me</span>
                </label>
                <Link to="/forgotpassword" className="forgot-link">Forgot Password</Link>
              </div>

              <button type="submit" className="signin-button">Sign In</button>

              {errors.general && (
                <div className="error-message" role="alert">
                  {errors.general}
                </div>
              )}

            </form>

            <div className="divider"><span>OR</span></div>

            <button type="button" className="google-button">
              <FaGoogle />
              <span>Continue with Google</span>
            </button>

            <p className="register-prompt">
              Don&apos;t have an account? <Link to="/register">Register</Link>
            </p>
          </div>
        </section>
      </div >
    </main >
  )
}
export default Login;