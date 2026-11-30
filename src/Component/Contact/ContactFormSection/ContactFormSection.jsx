import "./ContactFormSection.css";
import ContactCard from "./ContactCard/ContactCard"
import ContactForm from "./ContactForm/ContactForm"

function ContactFormSection() {
  return (
    <>
      <section className="contact-section">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-left">
              <ContactCard />
            </div>
            <div className="contact-right">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default ContactFormSection;