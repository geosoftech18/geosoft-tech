"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/core/components/card"
import { ChevronDown, ChevronUp } from "lucide-react"
import { FaqJsonLd } from "@/seo/FaqJsonLd"

const faqs = [
  {
    question: "Which is the best website designing company in Nagpur?",
    answer:
      "GEO Softech is among the most trusted web development partners serving Nagpur, with 300+ projects delivered across retail, healthcare, education, manufacturing, and professional services. We combine local market knowledge with modern development practices so sites rank and convert. Live portfolio work and client feedback reflect that focus on measurable results.",
  },
  {
    question: "Do you provide e-commerce website designing in Nagpur?",
    answer:
      "Yes. E-commerce is a core service. We build stores on WooCommerce, Shopify, Magento, and custom platforms with secure payments, inventory, mobile commerce, and conversion-focused product pages. Whether you are launching new or migrating an existing store, we handle the full build and handover.",
  },
  {
    question: "What is the cost of website designing in Nagpur?",
    answer:
      "A professional business website typically starts from ₹15,000–₹40,000. Landing pages often start lower, while e-commerce and custom applications vary by catalogue size and integrations. We share transparent packages for startups, SMEs, and enterprises with no hidden charges after the scope is agreed.",
  },
  {
    question: "Can you redesign my existing website without affecting my SEO rankings?",
    answer:
      "Yes. Redesign projects are structured to protect SEO equity. We audit URLs, metadata, and ranking pages first, then implement redirects and on-page foundations so visibility is maintained or improved after launch. Speed and UX upgrades are included without discarding hard-won search equity.",
  },
  {
    question: "Do you provide SEO and digital marketing services along with website development?",
    answer:
      "Yes. Alongside development we offer SEO, social media marketing, and growth strategy. We recommend building SEO-friendly structure, speed, schema readiness, and mobile responsiveness from day one so the site is ready to rank instead of being retrofitted later.",
  },
  {
    question: "How long does a website take to build in Nagpur?",
    answer:
      "Most business or brochure websites take 2–4 weeks from brief to launch. E-commerce stores and custom portals usually take 4–8 weeks depending on catalogue size, integrations, and revision rounds. You receive clear milestones for design, development, testing, and go-live.",
  },
  {
    question: "Do you build in Next.js or WordPress?",
    answer:
      "Both. We use Next.js for high-performance marketing sites and custom apps, and WordPress or CMS platforms when your team needs easy content editing. Stack choice follows your goals, content workflow, and budget — confirmed during discovery before development starts.",
  },
  {
    question: "Do you offer maintenance contracts?",
    answer:
      "Yes. Maintenance plans typically start from ₹3,000 per month and cover updates, backups, security checks, bug fixes, and small content changes. Priority support keeps your site secure and usable after launch so your team can focus on sales instead of technical upkeep.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-muted/30">
      <FaqJsonLd faqs={faqs} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-semibold text-foreground mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Answers about website designing services, pricing, timelines, and tech stacks for Nagpur businesses.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <Card key={faq.question} className="border-border bg-[#00bf62]/10">
                <CardContent className="p-0">
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    className="w-full p-4 sm:p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <h3 className="text-base sm:text-lg font-semibold text-foreground pr-3 sm:pr-4">
                      {faq.question}
                    </h3>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 sm:h-5 sm:w-5 text-[#00bf62] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5 text-[#00bf62] flex-shrink-0" />
                    )}
                  </button>
                  {/* Answer always present in HTML; collapsed answers stay readable to crawlers via sr-only */}
                  <div className={isOpen ? "px-4 sm:px-6 pb-4 sm:pb-6" : "sr-only"}>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <p className="max-w-4xl mx-auto mt-8 text-center text-sm sm:text-base text-muted-foreground">
          Looking for more? Compare our{" "}
          <Link
            href="/services/webdevelopment"
            className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]"
          >
            web development services
          </Link>
          , review{" "}
          <Link
            href="#pricing"
            className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]"
          >
            website designing cost in Nagpur
          </Link>
          , or see{" "}
          <Link
            href="#case-studies"
            className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]"
          >
            Nagpur project case studies
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
