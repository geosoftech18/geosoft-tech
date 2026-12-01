"use client"

import { Card, CardContent } from "@/core/components/card"
import { Badge } from "@/core/components/badge"
// import { Button } from "@/core/components/Button"
import { MapPin, Users, Lightbulb, Heart, Zap, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const teamMembers = [
  {
    name: "Arjun Mehta",
    role: "Founder & Lead Developer",
    image: "/professional-indian-male-developer-headshot.jpg",
    expertise: ["Full-stack Development", "System Architecture", "Team Leadership"],
  },
  {
    name: "Sneha Patel",
    role: "UI/UX Designer",
    image: "/professional-indian-female-designer-headshot.jpg",
    expertise: ["User Experience", "Visual Design", "Prototyping"],
  },
  {
    name: "Rohit Kumar",
    role: "SEO Specialist",
    image: "/professional-indian-male-seo-specialist-headshot.jpg",
    expertise: ["Search Optimization", "Content Strategy", "Analytics"],
  },
]

const values = [
  {
    icon: Heart,
    title: "Client-First Approach",
    description: "Your business outcomes are our measuring stick. We build long-term client relationships on trust, transparency, and results — not one-off transactions. ",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Creativity",
    description: "We stay ahead of front-end and back-end technology trends to deliver websites that are modern, maintainable, and built to last. ",
  },
  {
    icon: Zap,
    title: "Performance Driven",
    description: "Every website we build is optimised for speed, search engine visibility, and conversion performance. ROI is always part of the brief. ",
  },
  {
    icon: Users,
    title: "Market-Aware Delivery",
    description: "We understand local industries, customers, and competition — and that context shapes every project we take on.",
  },
]

export function AboutSection() {
  const [currentTeamSlide, setCurrentTeamSlide] = useState(0)

  const nextTeamSlide = () => {
    setCurrentTeamSlide((prev) => (prev + 1) % teamMembers.length)
  }

  const prevTeamSlide = () => {
    setCurrentTeamSlide((prev) => (prev - 1 + teamMembers.length) % teamMembers.length)
  }

  const goToTeamSlide = (index: number) => {
    setCurrentTeamSlide(index)
  }

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Company Story */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-semibold text-foreground mb-4 text-balance">
          About GEO Softech      </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Founded in 2018, we are Nagpur&apos;s trusted web design and development partner, helping businesses
            establish a strong digital presence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 mb-12 sm:mb-16 lg:mb-20">
          <div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 sm:mb-6">Our Story</h3>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground">
              <p>
              GEO Softech was built on a single conviction: that every business — whether a first-time startup or an established enterprise — deserves a website that actually works for them.               </p>
              <p>
Since 2018, we have grown from a small team of passionate developers into a full-service web development agency trusted by 300+ businesses across Nagpur and beyond. We combine sharp local market knowledge with the technical expertise to build sites that perform at a global standard.
              </p>
              <p>
              We don't just write code. We build digital infrastructure that helps businesses generate leads, build credibility, and grow consistently.               </p>
              <p>
                We also deliver{" "}
                <Link href="/services/webdevelopment" className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]">
                  web development services
                </Link>
                {" "}nationwide, plus dedicated{" "}
                <Link href="/services/webdevelopment/services/corporate" className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]">
                  corporate website design in Nagpur
                </Link>
                {" "}and live{" "}
                <Link href="#case-studies" className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]">
                  Nagpur client case studies
                </Link>
                .
              </p>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#00bf62]" />
                <span className="text-xs sm:text-sm font-medium">Nagpur, Maharashtra</span>
              </div>
              <Badge variant="secondary" className="text-xs !bg-yellow-700 text-white">Est. 2018</Badge>
            </div>
          </div>

          <div>
            <img
              src="/services/webdevelopment/nagpur-office-team.jpg"
              alt="GEO Softech Nagpur team collaborating on website design projects"
              className="w-full h-60 sm:h-80 object-cover rounded-lg shadow-lg"
              loading="lazy"
              width={800}
              height={480}
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-8 sm:mb-12 text-center">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-border bg-[#00bf62]/5 hover:shadow-lg transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="p-2 sm:p-3 bg-[#00bf62]/10 rounded-lg w-fit mx-auto mb-3 sm:mb-4">
                    <value.icon className="h-6 w-6 sm:h-8 sm:w-8 text-[#00bf62]" />
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-card-foreground mb-2 sm:mb-3">{value.title}</h4>
                  <p className="text-muted-foreground text-xs sm:text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        
      </div>
    </section>
  )
}
