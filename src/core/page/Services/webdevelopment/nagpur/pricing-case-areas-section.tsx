"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/core/components/card"
import { ConsultationForm } from "@/core/components/ConsultationForm"
import {
  IndianRupee,
  MapPinned,
  Briefcase,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const pricing = [
  {
    type: "Business / brochure website",
    range: "₹15,000 – ₹40,000",
    notes: "5–12 pages, enquiry forms, basic SEO setup, mobile-responsive design",
  },
  {
    type: "Landing page / campaign page",
    range: "₹8,000 – ₹20,000",
    notes: "Single-offer page with CTA, lead capture, and tracking-ready structure",
  },
  {
    type: "E-commerce store",
    range: "₹40,000 – ₹1,50,000+",
    notes: "Catalogue, payments, inventory, and checkout — priced by product volume and integrations",
  },
  {
    type: "Custom web application",
    range: "Custom quote",
    notes: "Portals, dashboards, and workflows scoped after discovery",
  },
  {
    type: "Maintenance contract",
    range: "From ₹3,000 / month",
    notes: "Updates, backups, security checks, and priority support",
  },
]

const caseStudies = [
  {
    name: "Sai Sun Energy",
    location: "Plot no-1, Natraj society, Gorewada Road, Nagpur-440013",
    problem:
      "A Nagpur-based solar EPC brand needed a clear digital presence to explain turnkey solar solutions and convert residential, commercial, and industrial enquiries.",
    built:
      "Full marketing website for Sai Sun Energy covering EPC, engineering, project management, O&M, financing options, project highlights, and consultation lead forms.",
    result:
      "Clear service storytelling and a stronger path from discovery to free consultation for solar projects across Nagpur and nearby markets.",
    href: "https://saisunenergy.com/",
    hrefLabel: "Visit Sai Sun Energy website",
    relatedServiceHref: "/services/webdevelopment/services/corporate",
    relatedServiceLabel: "Corporate website design in Nagpur",
  },
  {
    name: "Aone Consultancy",
    problem:
      "A CFO and financial consultancy practice needed a professional website to explain outsourced CFO services and convert businesses seeking senior finance support.",
    built:
      "Service-led marketing site highlighting virtual / outsourced CFO offerings, engagement models, and enquiry paths for business owners and firms.",
    result:
      "Clearer positioning for CFO services and a smoother journey from service discovery to consultation requests.",
    href: "https://www.aoneoutsourcing.au/",
    hrefLabel: "Visit Aone Consultancy website",
    relatedServiceHref: "/services/webdevelopment/services/corporate",
    relatedServiceLabel: "Corporate website design in Nagpur",
  },
]

const areas = [
  "Dharampeth",
  "Civil Lines",
  "Sitabuldi",
  "Wardha Road",
  "Manish Nagar",
  "Hingna",
  "Butibori",
  "Kamptee Road",
  "Trimurti Nagar",
  "Pratap Nagar",
]

export function PricingCaseAreasSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [itemsPerSlide, setItemsPerSlide] = useState(1)
  const [totalSlides, setTotalSlides] = useState(1)
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)

  useEffect(() => {
    const updateItemsPerSlide = () => {
      if (window.innerWidth < 768) {
        setItemsPerSlide(1)
      } else if (window.innerWidth < 1024) {
        setItemsPerSlide(2)
      } else {
        setItemsPerSlide(3)
      }
    }

    updateItemsPerSlide()
    window.addEventListener("resize", updateItemsPerSlide)
    return () => window.removeEventListener("resize", updateItemsPerSlide)
  }, [])

  useEffect(() => {
    setTotalSlides(Math.ceil(pricing.length / itemsPerSlide))
    setCurrentSlide(0)
  }, [itemsPerSlide])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  const goToSlide = (index: number) => setCurrentSlide(index)

  return (
    <>
      <section id="pricing" className="py-12 sm:py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00bf62]/30 bg-[#00bf62]/10 px-4 py-1.5 text-sm font-semibold text-[#00bf62]">
              <IndianRupee className="h-4 w-4" />
              Nagpur Pricing Guidance
            </span>
            <h2 className="mb-3 text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
              Website Designing Cost in Nagpur
            </h2>
            <p className="text-muted-foreground">
              Starting ranges for common project types. Final quotes depend on pages, features, integrations, and
              timeline — confirmed before work starts.
            </p>
          </div>

          <div className="relative px-8 sm:px-10">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div
                      className={`grid gap-4 sm:gap-6 ${
                        itemsPerSlide === 1
                          ? "grid-cols-1"
                          : itemsPerSlide === 2
                            ? "grid-cols-2"
                            : "grid-cols-3"
                      }`}
                    >
                      {pricing
                        .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                        .map((item) => (
                          <Card
                            key={item.type}
                            className="h-full border-border bg-white shadow-sm transition-shadow hover:shadow-md"
                          >
                            <CardContent className="flex h-full flex-col p-5 sm:p-6">
                              <h3 className="mb-2 text-base font-bold text-foreground sm:text-lg">
                                {item.type}
                              </h3>
                              <p className="mb-3 text-lg font-semibold text-[#00bf62] sm:text-xl">
                                {item.range}
                              </p>
                              <p className="mt-auto text-sm text-muted-foreground">{item.notes}</p>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border bg-background/90 p-2 shadow-lg backdrop-blur transition-all hover:scale-110 hover:bg-background sm:p-3"
              aria-label="Previous pricing packages"
            >
              <ChevronLeft className="h-4 w-4 text-foreground sm:h-5 sm:w-5" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border bg-background/90 p-2 shadow-lg backdrop-blur transition-all hover:scale-110 hover:bg-background sm:p-3"
              aria-label="Next pricing packages"
            >
              <ChevronRight className="h-4 w-4 text-foreground sm:h-5 sm:w-5" />
            </button>

            <div className="mt-8 flex justify-center space-x-2 sm:mt-10">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToSlide(index)}
                  className={`rounded-full transition-all duration-300 !p-0 ${
                    index === currentSlide
                      ? "h-3 w-8 bg-[#00bf62] shadow-lg"
                      : "h-3 w-3 bg-muted-foreground/30 hover:scale-125 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to pricing slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center sm:mt-10">
            <button
              type="button"
              onClick={() => setIsConsultationOpen(true)}
              className="inline-flex items-center justify-center rounded-xl bg-[#00bf62] px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#00994e] hover:shadow-xl sm:text-base"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </section>

      <ConsultationForm
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      <section id="case-studies" className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00bf62]/30 bg-[#00bf62]/10 px-4 py-1.5 text-sm font-semibold text-[#00bf62]">
              <Briefcase className="h-4 w-4" />
              Selected Project Outcomes
            </span>
            <h2 className="mb-3 text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
              Case Studies: Problem, Build, Result
            </h2>
            <p className="text-muted-foreground">
              A sample of live projects from our portfolio. Each summary covers the challenge, what we built, and the
              outcome.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            {caseStudies.map((study) => (
              <Card key={study.name} className="border-border bg-[#00bf62]/5">
                <CardContent className="p-6">
                  <div className="mb-4 space-y-2">
                    <h3 className="text-xl font-bold text-foreground">{study.name}</h3>
                    {"location" in study && study.location ? (
                      <p className="inline-flex items-start gap-1.5 text-sm font-medium text-[#00bf62]">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{study.location}</span>
                      </p>
                    ) : null}
                  </div>
                  <p className="mb-3 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Problem: </span>
                    {study.problem}
                  </p>
                  <p className="mb-3 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">What we built: </span>
                    {study.built}
                  </p>
                  <p className="mb-4 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Result: </span>
                    {study.result}
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
                    <Link
                      href={study.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#00bf62] underline underline-offset-2"
                    >
                      {study.hrefLabel}
                    </Link>
                    <Link
                      href={study.relatedServiceHref}
                      className="text-sm font-medium text-[#00bf62] underline underline-offset-2"
                    >
                      {study.relatedServiceLabel}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="areas-served" className="py-12 sm:py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00bf62]/30 bg-[#00bf62]/10 px-4 py-1.5 text-sm font-semibold text-[#00bf62]">
              <MapPinned className="h-4 w-4" />
              Areas We Serve
            </span>
            <h2 className="mb-3 text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
              Website Designing Across Nagpur
            </h2>
            <p className="text-muted-foreground">
              We support businesses across the city and nearby commercial corridors. If your area is not listed, ask —
              we work with clients throughout the region.
            </p>
          </div>

          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-[#00bf62]/25 bg-white px-4 py-2 text-sm font-medium text-foreground"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
