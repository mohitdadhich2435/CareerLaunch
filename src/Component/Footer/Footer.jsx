import "./Footer.css"
import { siteConfig } from "../../data/siteConfig";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <>
      <footer className="footer-section text-white pt-5 pb-3">
        <div className="container">
          <div className="row">
            {/*  Brand */}
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold">CareerLaunch</h5>
              <p className="small">
                Smart resume optimization platform that helps students
                tailor resumes based on job descriptions and improve
                shortlist chances.
              </p>
            </div>
            {/*  Quick Links */}
            <div className="col-md-2 mb-4">
              <h6 className="fw-semibold">Quick Links</h6>
              <ul className="list-unstyled small">
                <li><Link to="/" className="footer-link">Home</Link></li>
                <li><Link to="" className="footer-link">Features</Link></li>
                <li><Link to="#demo" className="footer-link">Demo</Link></li>
                <li><Link className="footer-link" to="/login">Login</Link></li>
              </ul>
            </div>
            {/*  Resources */}
            <div className="col-md-3 mb-4">
              <h6 className="fw-semibold">Resources</h6>
              <ul className="list-unstyled small">
                <li><Link to="/privacypolicy" className="footer-link">Privacy Policy</Link></li>
                <li><Link to="/terms" className="footer-link">Terms & Conditions</Link></li>
                <li><Link to="/helpCenter" className="footer-link">Help Center</Link></li>
              </ul>
            </div>
            {/*  Contact */}
            <div className="col-md-3 mb-4">
              <h6 className="fw-semibold">Contact</h6>
              <p className="small mb-1">Email: <a className="footer-link ms-1" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
              <p className="small">
                Phone: <a href={`tel:${siteConfig.phone}`} className="footer-link ms-1">{siteConfig.phone}</a>
              </p>
            </div>
          </div>
          <div className="footer-line">
            <div className="text-center small">
              © 2026 CareerLaunch. All Rights Reserved.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
export default Footer;