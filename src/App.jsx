import Navbar from './components/layout/Navbar'
import Hero from './components/home/Hero'
import TrustStrip from './components/home/TrustStrip'
import ServicesSection from './components/home/ServicesSection'
import WhyChooseUs from './components/home/WhyChooseUs'
import AudienceSection from './components/home/AudienceSection'
import ProcessSection from './components/home/ProcessSection'
import AboutSection from './components/home/AboutSection'
import FAQSection from './components/home/FAQSection'
import ContactSection from './components/home/ContactSection'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/common/FloatingWhatsApp'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <ServicesSection />
        <WhyChooseUs />
        <AudienceSection />
        <ProcessSection />
        <AboutSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
