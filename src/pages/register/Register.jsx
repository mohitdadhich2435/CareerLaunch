import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  // Role ko React state mein rakhenge
  const [role, setRole] = useState("student");

  // Saare form fields ek hi object mein
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    date: "",

    // Student fields
    course: "",
    collegeName: "",
    passoutYear: "",
    twelfthDetails: "",
    tenthDetails: "",

    // HR fields
    companyName: "",
    experience: "",
    companyAddress: "",
    alternatePhone: "",

    // Password
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Har input ko handle karne wala single function
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  // Register button click
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Common validation
    if (
      !form.fullName ||
      !form.username ||
      !form.email ||
      !form.phone ||
      !form.date
    ) {
      setError("Please fill all required fields.");
      return;
    }

    // Student validation
    if (role === "student") {
      if (
        !form.course ||
        !form.collegeName ||
        !form.passoutYear ||
        !form.twelfthDetails ||
        !form.tenthDetails
      ) {
        setError("Please fill all student fields.");
        return;
      }
    }

    // HR validation
    if (role === "hr") {
      if (
        !form.companyName ||
        !form.experience ||
        !form.companyAddress
      ) {
        setError("Please fill all HR fields.");
        return;
      }
    }

    // Password validation
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,

      options: {
        emailRedirectTo: `${window.location.origin}/emailverification`,

        data: {
          fullName: form.fullName,
          username: form.username,
          phone: form.phone,
          date: form.date,
          role: role,

          course: role === "student" ? form.course : null,
          collegeName: role === "student" ? form.collegeName : null,
          passoutYear: role === "student" ? form.passoutYear : null,
          twelfthDetails: role === "student" ? form.twelfthDetails : null,
          tenthDetails: role === "student" ? form.tenthDetails : null,

          companyName: role === "hr" ? form.companyName : null,
          experience: role === "hr" ? form.experience : null,
          companyAddress: role === "hr" ? form.companyAddress : null,
          alternatePhone: role === "hr" ? form.alternatePhone : null,
        },
      },
    });

    if (error) {
      setError(error.message);
      return;
    }

    console.log("Supabase signup response:", data);

    setSuccess(
      "Account created successfully! Please check your email for verification."
    );
    navigate("/emailverification", {
      state: {
        email: form.email,
      },
    });
  };
  

  return (
    <div className="container d-flex justify-content-center align-items-center py-5">
      <div className="register-card p-4">

        <h3 className="text-center mb-4">
          Create Account
        </h3>

        {/* ROLE TOGGLE */}
        <div className="role-toggle mb-4">

          <button
            type="button"
            className={`role-btn ${role === "student" ? "active" : ""}`}
            onClick={() => setRole("student")}
          >
            Job Seeker
          </button>

          <button
            type="button"
            className={`role-btn ${role === "hr" ? "active" : ""}`}
            onClick={() => setRole("hr")}
          >
            HR
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="row">

            {/* LEFT COLUMN */}
            <div className="col-md-6">

              <div className="mb-3">
                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  placeholder="Full Name"
                  value={form.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  placeholder="Username"
                  value={form.username}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <input
                  type="date"
                  name="date"
                  className="form-control"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>

            </div>


            {/* RIGHT COLUMN */}
            <div className="col-md-6">

              {/* STUDENT FIELDS */}
              {role === "student" && (
                <>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="course"
                      className="form-control"
                      placeholder="Course (e.g. BCA)"
                      value={form.course}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="collegeName"
                      className="form-control"
                      placeholder="College Name"
                      value={form.collegeName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="passoutYear"
                      className="form-control"
                      placeholder="Passout Year"
                      value={form.passoutYear}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="twelfthDetails"
                      className="form-control"
                      placeholder="12th Percentage / Details"
                      value={form.twelfthDetails}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="tenthDetails"
                      className="form-control"
                      placeholder="10th Percentage / Details"
                      value={form.tenthDetails}
                      onChange={handleChange}
                    />
                  </div>

                </>
              )}


              {/* HR FIELDS */}
              {role === "hr" && (
                <>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="companyName"
                      className="form-control"
                      placeholder="Company Name"
                      value={form.companyName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="experience"
                      className="form-control"
                      placeholder="Experience (Years)"
                      value={form.experience}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="companyAddress"
                      className="form-control"
                      placeholder="Company Address"
                      value={form.companyAddress}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="alternatePhone"
                      className="form-control"
                      placeholder="Alternate Phone (Optional)"
                      value={form.alternatePhone}
                      onChange={handleChange}
                    />
                  </div>

                </>
              )}

            </div>
          </div>


          {/* PASSWORD */}
          <div className="row mt-2">

            <div className="col-md-6">
              <div className="mb-3">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="mb-3">
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Confirm Password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                />
              </div>
            </div>

          </div>


          {/* ERROR */}
          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}


          {/* SUCCESS */}
          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}


          <button
            type="submit"
            className="btn btn-primary w-100 mt-3"
          >
            Register
          </button>


          <div className="text-center mt-3">
            <small>
              Already have an account?{" "}
              <Link to="/login">
                Login
              </Link>
            </small>
          </div>

        </form>

      </div>
    </div>
  );
}

export default Register;