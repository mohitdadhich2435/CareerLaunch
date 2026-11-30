import MainLayout from "../layouts/MainLayout"
import AboutHero from "../Component/about/AboutHero/AboutHero"
import Mission from "../Component/about/Mission/Mission"
import Offer from "../Component/about/Offer/Offer"
import HowItWorkAbout from "../Component/about/HowItWorkAbout/HowItWorkAbout"
import WhyChoose from "../Component/about/WhyChoose/WhyChoose"
import Vision from "../Component/about/Vision/Vision"
import CTA from "../Component/about/CTA/CTA"
function About() {
  return (
    <MainLayout>
      <AboutHero />
      <Mission />
      <Offer />
      <HowItWorkAbout />
      <WhyChoose />
      <Vision />
      <CTA />
    </MainLayout>
  )
}
export default About;