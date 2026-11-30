import "./ContactForm.css"
import { FaUser, FaEnvelope, FaTag, FaMessage, FaPaperPlane, FaLock, } from "react-icons/fa6"

function ContactForm() {
  return (
    <div className="contact-form">
      <h2>Send Us A Message</h2>
      <p className="form-description">
        Fill out the form and we'll get back to you as soon as possible.
      </p>
      <form>

        {/* Name */}
        
        <div className="input-group-custom">
          <span className="input-icon">
            <FaUser />
          </span>
          <input type="text" placeholder="Your Name" />
        </div>
        
        {/* Email */}
        
        <div className="input-group-custom">
          <span className="input-icon">
            <FaEnvelope />
          </span>
          <input type="email" placeholder="Your Email" />
        
        </div>
        
        {/* Subject */}
        
        <div className="input-group-custom">
          <span className="input-icon">
            <FaTag />
          </span>
          <input type="text" placeholder="Subject" />
        
        </div>
        
        {/* Message */}
        
        <div className="input-group-custom textarea-group">
          <span className="input-icon textarea-icon">
            <FaMessage />
          </span>
          <textarea rows="7" placeholder="Your Message"></textarea>
        </div>

        {/* Button */}

        <button type="submit" className="send-btn">
          <FaPaperPlane /> Send Message
        </button>

        {/* Footer */}

        <div className="privacy-text">
          <FaLock />
          <span>
            We respect your privacy. Your information is safe with us.
          </span>
        </div>
      </form>
    </div>
  );
}
export default ContactForm;