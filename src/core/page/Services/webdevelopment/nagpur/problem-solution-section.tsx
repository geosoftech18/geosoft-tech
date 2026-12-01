"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  AlertTriangle,
  SearchX,
  Timer,
  Smartphone,
  MousePointerClick,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { Card, CardContent } from "@/core/components/card"
import { Button } from "@/core/components/ui/button"
import { ConsultationForm } from "@/core/components/ConsultationForm"

const painPoints = [
  {
    icon: SearchX,
    title: "Your Website Doesn't Show Up When Customers Search",
    description:
      "Most buyers research online before making contact. If your business is not appearing for your core services in local search, those customers are finding competitors instead. A website without SEO-friendly development is essentially invisible.",
    accent: "from-red-500/10 to-orange-500/5",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    border: "border-red-200/80",
  },
  {
    icon: Timer,
    title: "Visitors Leave Within Seconds — and Never Come Back",
    description:
      "A slow-loading, hard-to-navigate website signals unprofessionalism before a single word is read. When pages take several seconds to load, visitors leave quickly — and every slow second is a lost enquiry.",
    accent: "from-orange-500/10 to-amber-500/5",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    border: "border-orange-200/80",
  },
  {
    icon: Smartphone,
    title: "Your Site Looks Fine on a Desktop. On Mobile, It Breaks.",
    description:
      "A large share of web traffic in India comes from mobile devices. If your website is not fully responsive — with proper touch targets, readable text, and fast mobile load times — you are delivering a poor experience to most visitors.",
    accent: "from-amber-500/10 to-yellow-500/5",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    border: "border-amber-200/80",
  },
  {
    icon: MousePointerClick,
    title: "You're Getting Traffic but Zero Enquiries",
    description:
      "Traffic without conversions is a design problem, not a marketing problem. Unclear calls to action, no trust signals, confusing navigation, and weak messaging all contribute to a website that attracts visitors but fails to turn them into leads.",
    accent: "from-rose-500/10 to-red-500/5",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
    border: "border-rose-200/80",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export function ProblemSolutionSection() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)

  return (
    <section id="problem" className="relative overflow-hidden py-10 sm:py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-red-50/40 via-background to-background" />
      <div className="pointer-events-none absolute -left-24 top-16 h-56 w-56 rounded-full bg-red-200/30 blur-3xl sm:-left-32 sm:top-20 sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-56 w-56 rounded-full bg-orange-200/20 blur-3xl sm:-right-32 sm:bottom-20 sm:h-72 sm:w-72" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 max-w-4xl text-center sm:mb-12 md:mb-16"
        >
          <span className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 sm:mb-4 sm:px-4 sm:text-sm">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            The Real Problem
          </span>
          <h2 className="mb-3 text-balance text-xl font-semibold leading-snug text-foreground sm:mb-4 sm:text-3xl md:text-4xl">
            Is Your Website{" "}
            <span className="text-red-600 underline decoration-red-200 decoration-4 underline-offset-4">
              Costing You Business
            </span>{" "}
            Without You Knowing It?
          </h2>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            Most Nagpur businesses have a website. Very few have one that consistently brings in leads, ranks on
            Google, and builds trust with first-time visitors. The gap between the two is larger than most founders
            realise.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mb-8 grid grid-cols-1 gap-4 sm:mb-12 sm:grid-cols-2 sm:gap-5 md:gap-6 lg:mb-16"
        >
          {painPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <motion.div key={point.title} variants={itemVariants} className="min-w-0">
                <Card
                  className={`group h-full overflow-hidden border-2 ${point.border} bg-gradient-to-br ${point.accent} transition-all duration-300 hover:shadow-lg sm:hover:-translate-y-1`}
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${point.iconBg} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${point.iconColor}`} />
                      </div>
                      <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-bold text-muted-foreground">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mb-2 text-base font-bold leading-snug text-foreground sm:mb-3 sm:text-lg md:text-xl">
                      {point.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {point.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="min-w-0"
        >
          <Card className="relative overflow-hidden border-2 border-[#00bf62]/30 bg-gradient-to-br from-[#00bf62]/10 via-white to-emerald-50/50 shadow-xl">
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#00bf62]/10 blur-2xl sm:h-48 sm:w-48" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-emerald-200/30 blur-2xl sm:h-48 sm:w-48" />

            <CardContent className="relative p-4 sm:p-8 md:p-10 lg:p-12">
              <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div className="min-w-0">
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00bf62]/30 bg-[#00bf62]/10 px-3 py-1.5 text-xs font-semibold text-[#00bf62] sm:mb-4 sm:px-4 sm:text-sm">
                    <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    The Solution
                  </span>
                  <h3 className="mb-3 text-lg font-bold leading-snug text-foreground sm:mb-4 sm:text-2xl md:text-3xl">
                    GEO Softech Builds Websites That Fix All Four Problems — Before They Cost You More Business
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-muted-foreground sm:mb-6 sm:text-base md:text-lg">
                    We don&apos;t build websites that look good in screenshots. We build business-focused web solutions
                    in Nagpur that are technically sound, conversion-optimised, and built to rank — so your website
                    works as hard as you do.
                  </p>

                  <ul className="mb-0 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                    {[
                      "SEO-ready from day one",
                      "Mobile-first responsive design",
                      "Fast load times & performance",
                      "Conversion-focused UX",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-foreground sm:items-center sm:text-base">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00bf62] sm:mt-0 sm:h-5 sm:w-5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex w-full flex-col items-stretch gap-3 sm:gap-4 lg:min-w-[240px] lg:items-center">
                  <Button
                    size="lg"
                    className="h-auto w-full whitespace-normal bg-[#00bf62] px-4 py-3 text-sm font-semibold leading-snug text-white hover:bg-[#00bf62]/90 sm:px-6 sm:text-base"
                    onClick={() => setIsConsultationOpen(true)}
                  >
                    <span className="inline-flex items-center justify-center gap-2 text-center">
                      Fix My Website — Get a Free Audit
                      <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                    </span>
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    No obligation · Response within 24 hours
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <ConsultationForm isOpen={isConsultationOpen} onClose={() => setIsConsultationOpen(false)} />
    </section>
  )
}
