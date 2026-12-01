"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/core/components/card"
import {
  Globe,
  ShoppingCart,
  Search,
  Smartphone,
  Code,
  Palette,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { nagpurServiceHref, type NagpurServiceSlug } from "./service-pages-data"

const services: {
  icon: typeof Globe
  title: string
  description: string
  features: string[]
  slug: NagpurServiceSlug
}[] = [
  {
    icon: Globe,
    title: "Corporate Website Design",
    description:
      "We build brand-aligned corporate sites for Nagpur manufacturers, clinics, coaching centres, and professional firms that need credibility online. Typical deliverables include service pages, trust sections, enquiry forms, and a CMS your team can update. The goal is a site that looks established and turns visitors into calls.",
    features: ["Professional UI/UX", "Brand Integration", "Content Management", "Performance Optimized"],
    slug: "corporate",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Website Development",
    description:
      "Retailers and distributors across Nagpur use our stores to sell online with secure checkout and inventory control. We deliver catalogue setup, payment integration, and mobile-friendly product pages on WooCommerce, Shopify, Magento, or custom stacks. Training is included so your staff can manage orders after launch.",
    features: ["WooCommerce", "Shopify", "Magento", "Custom Solutions"],
    slug: "ecommerce",
  },
  {
    icon: Smartphone,
    title: "Responsive Web Design",
    description:
      "Most local customers browse on phones first, so every layout we ship is mobile-first. We design flexible grids, touch-friendly navigation, and fast load times for phones, tablets, and desktops. The result is a consistent brand experience that does not break on smaller screens.",
    features: ["Mobile-First Design", "Cross-Browser Compatible", "Touch Optimized", "Fast Loading"],
    slug: "responsive",
  },
  {
    icon: Code,
    title: "WordPress & CMS Development",
    description:
      "Nagpur SMEs often need to publish blogs, offers, and service updates without waiting on a developer. We build WordPress or custom CMS sites with clean admin workflows and secure foundations. Your marketing or office team can edit pages after a short handover.",
    features: ["WordPress", "Custom CMS", "Easy Management", "Scalable Architecture"],
    slug: "wordpress-cms",
  },
  {
    icon: Search,
    title: "Landing Page Design & Development",
    description:
      "When you run ads or launch a product in Nagpur, a focused landing page protects your spend. We design single-offer pages with clear CTAs, lead forms, and tracking-ready sections. Ideal for campaigns, webinars, and high-intent service offers.",
    features: ["Conversion Focused", "A/B Testing", "Lead Generation", "Campaign Integration"],
    slug: "landing-pages",
  },
  {
    icon: Palette,
    title: "Website Redesign Services",
    description:
      "Outdated sites lose trust and rankings over time. Our redesign work for Nagpur businesses refreshes UI/UX and speed while protecting SEO equity with URL audits and redirects. You get a modern experience without starting from zero in search.",
    features: ["Modern UI/UX", "Performance Boost", "SEO Enhancement", "Mobile Optimization"],
    slug: "redesign",
  },
  {
    icon: Settings,
    title: "Website Maintenance & Support",
    description:
      "After launch, Nagpur clients need updates, security patches, and quick bug fixes. Our maintenance contracts cover backups, monitoring, and small content changes on a clear monthly plan. Your site stays secure and usable while you focus on sales.",
    features: ["Regular Updates", "Bug Fixes", "Performance Monitoring", "Priority Support"],
    slug: "maintenance",
  },
]

export function ServicesSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [itemsPerSlide, setItemsPerSlide] = useState(1)
  const [totalSlides, setTotalSlides] = useState(services.length)

  React.useEffect(() => {
    const updateItemsPerSlide = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerSlide(3)
      } else if (window.innerWidth >= 768) {
        setItemsPerSlide(2)
      } else {
        setItemsPerSlide(1)
      }
    }

    updateItemsPerSlide()
    window.addEventListener("resize", updateItemsPerSlide)
    return () => window.removeEventListener("resize", updateItemsPerSlide)
  }, [])

  React.useEffect(() => {
    setTotalSlides(Math.ceil(services.length / itemsPerSlide))
    setCurrentSlide(0)
  }, [itemsPerSlide])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  const goToSlide = (index: number) => setCurrentSlide(index)

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-semibold text-foreground mb-4 text-balance">
            Our Website Designing Services in Nagpur
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            From corporate websites to full-scale e-commerce platforms, we deliver{" "}
            <Link
              href="/services/webdevelopment"
              className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]"
            >
              website design and development
            </Link>{" "}
            solutions built for local startups, SMEs, and enterprises.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 px-2 sm:px-4">
                    {services
                      .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                      .map((service, index) => (
                        <Card
                          key={service.slug}
                          className="group hover:shadow-xl hover:scale-105 transition-all duration-500 border-border bg-[#00bf62]/10 backdrop-blur hover:bg-card"
                        >
                          <CardHeader>
                            <div className="p-3 bg-[#00bf62]/10 rounded-lg w-fit mb-4 group-hover:bg-[#00bf62]/20 group-hover:scale-110 transition-all duration-300">
                              <service.icon className="h-8 w-8 text-[#00bf62] group-hover:text-[#00bf62]/90" />
                            </div>
                            <CardTitle className="text-lg sm:text-xl font-bold text-card-foreground group-hover:text-[#00bf62] transition-colors duration-300">
                              {service.title}
                            </CardTitle>
                            <CardDescription className="text-sm sm:text-base text-muted-foreground group-hover:text-[#00bf62]/80 transition-colors duration-300">
                              {service.description}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2 mb-6">
                              {service.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-center text-sm text-muted-foreground group-hover:text-foreground/70 transition-colors duration-300"
                                >
                                  <div className="w-1.5 h-1.5 bg-[#00bf62] rounded-full mr-3" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                            <Link
                              href={nagpurServiceHref(service.slug)}
                              className="inline-flex w-full items-center justify-center rounded-md border border-input bg-transparent px-4 py-2 text-sm font-medium transition-all duration-300 hover:shadow-md group-hover:border-[#00bf62] group-hover:bg-[#00bf62] group-hover:text-white"
                            >
                              {service.title} in Nagpur
                            </Link>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 bg-background/80 backdrop-blur border border-border rounded-full p-2 sm:p-3 hover:bg-background hover:scale-110 transition-all duration-300 shadow-lg"
            aria-label="Previous services"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 text-foreground" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 bg-background/80 backdrop-blur border border-border rounded-full p-2 sm:p-3 hover:bg-background hover:scale-110 transition-all duration-300 shadow-lg"
            aria-label="Next services"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-foreground" />
          </button>

          <div className="flex justify-center mt-8 sm:mt-12 space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all !p-0 duration-300 rounded-full ${
                  index === currentSlide
                    ? "w-8 h-3 bg-[#00bf62] shadow-lg"
                    : "w-3 h-3 bg-muted-foreground/30 hover:bg-muted-foreground/50 hover:scale-125"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
