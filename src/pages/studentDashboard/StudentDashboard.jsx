import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import "./StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("dashboard");

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudentData();
  }, []);

  const getStudentData = async () => {
    setLoading(true);

    // 1. Get currently logged-in user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      navigate("/login");
      return;
    }

    setUser(user);

    // 2. Get profile data
    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profileError) {
      console.error("Profile fetch error:", profileError);
    } else {
      setProfile(profileData);
    }

    setLoading(false);
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error);
      return;
    }

    navigate("/login");
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <>
      <div className="student-dashboard">

        <header className="dashboard-header">
          <div>
            <h1>CareerLaunch</h1>
            <p>Student Dashboard</p>
          </div>

          <button onClick={handleLogout}>
            Logout
          </button>
        </header>

        <main className="dashboard-content">

          <section className="welcome-section">
            <h2>
              Welcome, {profile?.full_name || user?.user_metadata?.fullName} 👋
            </h2>

            <p>
              Let's take the next step toward your career.
            </p>
          </section>

          <section className="profile-card">
            <h2>My Profile</h2>

            <div className="profile-details">

              <div>
                <span>Name</span>
                <strong>
                  {profile?.full_name || "Not available"}
                </strong>
              </div>

              <div>
                <span>Username</span>
                <strong>
                  {profile?.username || "Not available"}
                </strong>
              </div>

              <div>
                <span>Email</span>
                <strong>
                  {user?.email || "Not available"}
                </strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>
                  {profile?.phone || "Not available"}
                </strong>
              </div>

              <div>
                <span>Course</span>
                <strong>
                  {profile?.course || "Not available"}
                </strong>
              </div>

              <div>
                <span>College</span>
                <strong>
                  {profile?.college_name || "Not available"}
                </strong>
              </div>

            </div>
          </section>

        </main>

      </div>
      <div>

        <aside className="dashboard-sidebar">
          <h2>CareerLaunch</h2>

          <button onClick={() => setActiveSection("dashboard")}>Dashboard</button>
          <button onClick={() => setActiveSection("profile")} >Profile</button>
          <button onClick={() => setActiveSection("jobs")} >Jobs</button>
          <button onClick={() => setActiveSection("resume")} >Resume</button>
          <button onClick={() => setActiveSection("analyzer")} >Resume Analyzer</button>
          <button onClick={handleLogout} >Logout</button>
        </aside>
        <main className="dashboard-main">

          {activeSection === "dashboard" && (
            <div>
              <h1>Dashboard</h1>
              <p>
                Welcome, {profile?.full_name} 👋
              </p>
            </div>
          )}

          {activeSection === "profile" && (
            <div>
              <h1>My Profile</h1>
              {/* existing profile information */}
            </div>
          )}

          {activeSection === "jobs" && (
            <div>
              <h1>Jobs</h1>
              <p>Jobs will appear here.</p>
            </div>
          )}

          {activeSection === "resume" && (
            <div>
              <h1>My Resume</h1>
              <p>Resume section coming next.</p>
            </div>
          )}

          {activeSection === "analyzer" && (
            <div>
              <h1>Resume Analyzer</h1>
              <p>Resume Analyzer will appear here.</p>
            </div>
          )}

        </main>
      </div>
    </>
  );
}

export default StudentDashboard;