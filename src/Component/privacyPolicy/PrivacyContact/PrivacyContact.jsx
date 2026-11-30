import "./PrivacyContact.css";
import { FaHeadset, FaEnvelope, FaLocationDot } from "react-icons/fa6";

function PrivacyContact() {
  return (
    <div className="privacy-contact-card">
      <div className="contact-icon"><FaHeadset /></div>
      <h3>Questions or Concerns?</h3>
      <p>
        If you have any questions about this Privacy Policy, feel free
        to reach out to us.
      </p>
      <div className="contact-divider" />
      <ul>
        <li><FaEnvelope /> privacy@careerlaunch.com</li>
        <li><FaEnvelope /> support@careerlaunch.com</li>
        <li><FaLocationDot /> Kishangarh, Rajasthan, India</li>
      </ul>
    </div>
  );
}

export default PrivacyContact;
