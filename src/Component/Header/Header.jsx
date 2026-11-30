import { Link } from "react-router-dom"
import "./Header.css"
function Header() {
  return (
    <>
      <main className="hero">
        <nav className="navbar navbar-expand-lg navbar-light shadow-sm hero-wrap">
          <div className="container">
            {/*  Logo + Name */}
            <Link className="navbar-brand fw-bold" to="/">
              CareerLaunch
            </Link>
            {/*  Mobile Toggle */}
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
              <ul className="navbar-nav align-items-center">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/jobs">Jobs</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/" onClick={() => alert("Login First")} >Resume Analyser</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">Contact</Link>
                </li>
                {/*  Login Dropdown */}
                <li className="nav-item">
                  <Link className=" btn  nav-link" to="/Login" role="button" >
                    Login
                  </Link>
                </li>
                {/*  Register Dropdown */}
                <li className="nav-item">
                  <Link className="nav-link btn btn-primary text-white px-3 ms-2" to="/Register" role="button" >
                    Register
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </main>
    </>
  );
}
export default Header;