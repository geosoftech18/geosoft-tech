"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/core/components/card"
import {
  CheckCircle,
  Award,
  MapPin,
  Palette,
  Search,
  Heart,
  Clock3,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const milestones = [
  {
    year: "2018",
    title: "Company Founded",
    description:
      "Started with a clear brief: help businesses grow with quality web development and measurable digital outcomes.",
  },
  {
    year: "2020",
    title: "100+ Projects",
    description:
      "Crossed 100 deliveries across retail, healthcare, education, manufacturing, and professional services.",
  },
  {
    year: "2022",
    title: "Team Expansion",
    description:
      "Grew designers, developers, and strategists to support larger SME and enterprise builds.",
  },
  {
    year: "2024",
    title: "300+ Success Stories",
    description:
      "Reached 300+ websites delivered for clients across Nagpur and other Indian markets.",
  },
  {
    year: "2026",
    title: "Local Growth Focus",
    description:
      "Continued investment in SEO-ready, conversion-focused websites and maintenance support for central India businesses.",
  },
]

const whyChooseUs = [
  {
    icon: MapPin,
    title: "Local Market Understanding",
    description:
      "We work with manufacturers, clinics, coaching centres, retailers, and professional firms across the city. Typical projects move from brief to launch in 2–6 weeks depending on scope, with a dedicated project owner and designer–developer pairing on every build.",
  },
  {
    icon: Palette,
    title: "Creative & Modern Design",
    description:
      "Each site is led by a designer who balances brand look with conversion paths. Layouts are built for local audiences first — clear services, trust signals, and mobile-first navigation that supports enquiries.",
  },
  {
    icon: Search,
    title: "SEO-Optimized Builds",
    description:
      "We integrate technical SEO into every build: heading structure, page speed, schema-ready markup, and mobile performance. That helps local search visibility without bolting SEO on after launch.",
  },
  {
    icon: Heart,
    title: "Complete Digital Support",
    description:
      "Beyond design and development, we support content updates, landing pages for campaigns, and ongoing maintenance. Social and SEO work can be added when growth goals need more than a website alone.",
  },
  {
    icon: Award,
    title: "Transparent Pricing Guidance",
    description:
      "Business websites typically start around ₹15,000–₹40,000. E-commerce and custom apps vary by catalogue size, integrations, and workflows. Final quotes depend on pages, features, and timeline — shared before work begins.",
  },
  {
    icon: Clock3,
    title: "Clear Turnaround Windows",
    description:
      "Brochure or service sites usually take 2–4 weeks. Stores and custom portals often take 4–8 weeks. You get milestones for design approval, development, testing, and launch so progress stays visible.",
  },
]

const benefits = [
  "Instant credibility with a professional first impression",
  "Layouts engineered to turn visitors into enquiries",
  "Lean, optimised code for faster load times",
  "Modern stacks including Next.js, Node.js, and CMS tools",
  "Local visibility first, with room to scale nationally",
]

const websiteBenefits = [
  "Stand out in competitive local search results",
  "Generate consistent leads from organic and paid traffic",
  "Build trust before a prospect ever calls or walks in",
  "Provide a seamless experience across every device",
  "Stay ahead of competitors still on outdated platforms",
]

function WhyChooseCard({
  item,
}: {
  item: (typeof whyChooseUs)[number]
}) {
  return (
    <Card className="h-full border-border bg-[#00bf62]/10 transition-shadow hover:shadow-lg">
      <CardContent className="p-6 sm:p-8">
        <div className="mb-4 w-fit rounded-xl bg-[#00bf62]/10 p-3 sm:mb-6 sm:p-4">
          <item.icon className="h-8 w-8 text-[#00bf62] sm:h-10 sm:w-10" />
        </div>
        <h3 className="mb-3 text-lg font-bold text-foreground sm:text-xl">{item.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{item.description}</p>
      </CardContent>
    </Card>
  )
}

export function ExpertiseSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % whyChooseUs.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % whyChooseUs.length)
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + whyChooseUs.length) % whyChooseUs.length)

  return (
    <section className="py-12 sm:py-16 md:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="mb-4 text-balance text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl lg:text-4xl">
            Why GEO Softech Is a Strong Web Design Partner in Nagpur
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-base text-muted-foreground sm:text-lg md:text-xl">
            Choosing a website partner is a business decision. Here is how we work with local industries, timelines, and
            budgets — in one clear block.
          </p>
        </div>

        {/* Mobile carousel */}
        <div className="relative mb-12 md:hidden">
          <div className="overflow-hidden px-1">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {whyChooseUs.map((item) => (
                <div key={item.title} className="w-full flex-shrink-0 px-1">
                  <WhyChooseCard item={item} />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-0 top-1/2 z-10 -translate-x-1 -translate-y-1/2 rounded-full border border-border bg-background/95 p-2 shadow-lg"
            aria-label="Previous reason"
          >
            <ChevronLeft className="h-4 w-4 text-foreground" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-0 top-1/2 z-10 translate-x-1 -translate-y-1/2 rounded-full border border-border bg-background/95 p-2 shadow-lg"
            aria-label="Next reason"
          >
            <ChevronRight className="h-4 w-4 text-foreground" />
          </button>

          <div className="mt-5 flex justify-center gap-2">
            {whyChooseUs.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className={`rounded-full transition-all !p-0 ${
                  index === currentSlide
                    ? "h-2.5 w-7 bg-[#00bf62]"
                    : "h-2.5 w-2.5 bg-muted-foreground/30"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop / tablet grid — unchanged layout */}
        <div className="mb-12 hidden gap-5 sm:gap-6 md:mb-16 md:grid md:grid-cols-2 lg:mb-20 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <WhyChooseCard key={item.title} item={item} />
          ))}
        </div>

        <div className="mb-10 rounded-2xl border border-[#00bf62]/20 bg-[#00bf62]/5 p-5 sm:p-6">
          <p className="text-sm text-muted-foreground sm:text-base">
            Need paid visibility after launch? Explore our{" "}
            <Link
              href="/services/seo"
              className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]"
            >
              SEO and PPC / SEM services
            </Link>{" "}
            for search campaigns that send traffic to your new site.
          </p>
        </div>

        <div className="mb-12 sm:mb-16 lg:mb-20">
          <h3 className="mb-8 text-center text-xl font-bold text-foreground sm:mb-12 sm:text-2xl md:text-3xl">
            Benefits of Partnering with GEO Softech
          </h3>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#00bf62] sm:h-6 sm:w-6" />
                <span className="text-sm text-muted-foreground sm:text-base">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12 rounded-2xl bg-muted/30 p-6 sm:mb-16 sm:p-8 md:p-12 lg:mb-20">
          <h3 className="mb-4 text-center text-xl font-bold text-foreground sm:mb-6 sm:text-2xl md:text-3xl">
            Why Local Businesses Need a Professional Website
          </h3>
          <p className="mx-auto mb-8 max-w-3xl text-center text-base text-muted-foreground sm:text-lg">
            Competition across retail, healthcare, education, manufacturing, and services means your website is often
            the first serious touchpoint with a prospect. A professional build helps you:
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {websiteBenefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-xl border border-border bg-background p-6 text-center shadow-sm"
              >
                <div className="mx-auto mb-4 w-fit rounded-full bg-[#00bf62]/10 p-3">
                  <Users className="h-6 w-6 text-[#00bf62]" />
                </div>
                <p className="text-sm font-semibold text-foreground">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-8 text-center text-xl font-bold text-foreground sm:mb-12 sm:text-2xl md:text-3xl">
            Our Journey Since 2018
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="h-full rounded-xl border border-border bg-gradient-to-br from-[#00bf62]/5 to-secondary/5 p-6"
              >
                <div className="text-center">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#00bf62]/20 bg-[#00bf62]/10">
                    <span className="text-lg font-bold text-[#00bf62]">{milestone.year}</span>
                  </div>
                  <h4 className="mb-3 text-lg font-bold text-foreground">{milestone.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
