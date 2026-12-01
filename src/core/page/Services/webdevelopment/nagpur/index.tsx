import { HeroSection } from "./hero-section"
import { ProblemSolutionSection } from "./problem-solution-section"
import { AboutSection } from "./about-section"
import { ServicesSection } from "./services-section"
import { IndustriesSection } from "./industries-section"
import { ExpertiseSection } from "./expertise-section"
import { ProcessSection } from "./process-section"
import Portfoliosection from "./portfolio-section1"
import { FAQSection } from "./faq-section"
import { CTASection } from "./cta-section"
import { PricingCaseAreasSection } from "./pricing-case-areas-section"
import TestimonialsSection from "./testimonials-section"
import ServiceLocationInterlinks from "../service-location-interlinks"
import StickyFloatingButtons from "../../sticky-floating-buttons"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <ExpertiseSection />
      <ProcessSection />
      <TestimonialsSection />
      <ProblemSolutionSection />
      <Portfoliosection />
      <AboutSection />
      {/* <IndustriesSection /> */}
      <PricingCaseAreasSection />
      <FAQSection />
      <ServiceLocationInterlinks currentCity="nagpur" />
      <CTASection />
      <StickyFloatingButtons />
    </main>
  )
}
