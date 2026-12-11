"use client"

import HeroSection from "../hero-section";
import PortfolioSection from "../portfolio-section";
import ProblemSolutionSection from "../problem-solution-section";
import StickyFloatingButtons from "../sticky-floating-buttons";
import TechnologyStackSection from "../technology-stack-section";
import TestimonialsSection from "../testimonials-section";
import ServicesSection from "../services-section";
import TrustBuildersSection from "../trust-builders-section";
import ProcessWorkflowSection from "../process-workflow-section";
import FAQSection from "../faq-section";
import QuoteFormSection from "../quote-form-section";
import ContactFormSection from "../contact-form-section";
import ServiceLocationInterlinks from "./service-location-interlinks";

export default function Home() {
    return (
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <ServicesSection />
        <ContactFormSection />
        <QuoteFormSection />
        <TrustBuildersSection />
        <ProcessWorkflowSection />
        <PortfolioSection />
        <TestimonialsSection />
        <TechnologyStackSection />
        <section className="border-t border-gray-100 bg-gray-50 py-8 sm:py-10">
          <div className="container mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
              Building in central India? Explore{" "}
              <a
                href="/services/webdevelopment/development-in-nagpur"
                className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]"
              >
                custom websites for Nagpur businesses
              </a>{" "}
              — local delivery, clear pricing, and conversion-focused web design.
            </p>
          </div>
        </section>
        <ServiceLocationInterlinks />
        <FAQSection />
    
        <StickyFloatingButtons />
      </main>
    )
  }
  