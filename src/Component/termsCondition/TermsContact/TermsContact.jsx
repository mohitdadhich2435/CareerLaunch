import "./TermsContact.css";
import { FaGavel, FaEnvelope, FaLocationDot } from "react-icons/fa6";

function TermsContact() {
  return (
    <div className="terms-contact-card">
      <div className="contact-icon"><FaGavel /></div>
      <h3>Questions About These Terms?</h3>
      <p>
        If anything here is unclear, our team is happy to walk you
        through it.
      </p>
      <div className="contact-divider" />
      <ul>
        <li><FaEnvelope /> <a href="mailto:legal@careerlaunch.com">legal@careerlaunch.com</a></li>
        <li><FaEnvelope /> <a href="mailto:support@careerlaunch.com">support@careerlaunch.com</a></li>
        <li><FaLocationDot /> Kishangarh, Rajasthan, India</li>
      </ul>
    </div>
  );
}

export default TermsContact;
