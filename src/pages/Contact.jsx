import MainLayout from "../layouts/MainLayout"
import ContactHero from "../Component/Contact/ContactHero/ContactHero"
import ContactFormSection from "../Component/Contact/ContactFormSection/ContactFormSection"
import BusinessHours from "../Component/Contact/ContactFormSection/BusinessForm/BusinessForm"
function Contact() {
  return (
    <MainLayout>
      <ContactHero />
      <ContactFormSection />
      <BusinessHours />
    </MainLayout>
  )
}
export default Contact;