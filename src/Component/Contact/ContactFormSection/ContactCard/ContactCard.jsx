import "./ContactCard.css"
import { FaEnvelope, FaPhoneAlt, FaLocationArrow, FaHeadset, FaCheck } from "react-icons/fa";

function ContactCard() {
  return (
    <div className="contact-card">
      
      <h2>We're Here To Help!</h2>
      
      <p className="contact-card-description">
        Our support team is always ready to assist you with resume analysis, ATS reports, account, and general questions.
      </p>

      {/* Email */}
      <div className="contact-item">
        <div className="contact-icon">
          <FaEnvelope />
        </div>
        <div className="contact-info">
          <h5>Email Us</h5>
          <a href="mailto:support@careerlaunch.com" >support@careerlaunch.com</a>
          <span>We usually reply within 24 hours.</span>
        </div>
      </div>
      {/* Phone */}
      <div className="contact-item">
        <div className="contact-icon">
          <FaPhoneAlt />
        </div>
        <div className="contact-info">
          <h5>Call Us</h5>
          <a href="tel:+91XXXXXXXXXX">XXXXXXXXXX</a>
          <span>Mon - Fri, 9:00 AM - 6:00 PM </span>
        </div>
      </div>
      {/* Location */}
      <div className="contact-item">
        <div className="contact-icon">
          <FaLocationArrow />
        </div>
        <div className="contact-info">
          <h5>Our Location</h5>
          <p>Rajasthan, India</p>
          <span>Supporting Students across India.</span>
        </div>
      </div>
      {/* Help */}
      <div className="contact-help">
        <div className="contact-icon">
          <FaHeadset />
        </div>
        <h5>
          Need Help With?
        </h5>
        <ul>
          <li>
            <FaCheck /> Resume Analysis
          </li>
          <li>
            <FaCheck /> ATS Score & Reports
          </li>
          <li>
            <FaCheck /> Account & Billing
          </li>
          <li>
            <FaCheck /> General Queries
          </li>
        </ul>
      </div>

    </div>
  )
}
export default ContactCard;