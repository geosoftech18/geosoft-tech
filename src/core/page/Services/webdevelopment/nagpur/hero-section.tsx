"use client"
import { ConsultationForm } from "@/core/components/ConsultationForm"
import { Button}  from "@/core/components/ui/button"
import { Breadcrumb } from "@/core/components/Breadcrumb"
import { ArrowRight, MapPin, Users, Award } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export function HeroSection() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)
  return (
    <section id="home" className="relative py-12 sm:py-16 md:py-20 lg:py-32 mt-20 md:mt-0 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/services/webdevelopment/mumbai-skyline-with-modern-buildings-and-tech-work.jpg"
          alt="Website designing company in Nagpur — GEO Softech custom web development"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/70"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          <Breadcrumb
            className="mb-4"
            items={[
              { name: 'Home', href: '/' },
              { name: 'Services', href: '/services' },
              { name: 'Web Development', href: '/services/webdevelopment' },
              { name: 'Nagpur', href: '/services/webdevelopment/development-in-nagpur' },
            ]}
          />
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="h-5 w-5 text-[#00bf62]" />
            <span className="text-sm font-medium text-muted-foreground">Nagpur, India</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance leading-tight">
            Website Designing Company In Nagpur for Businesses That Want More Leads
          </h1>

          <p className="text-base sm:text-sm md:text-lg lg:text-lg text-muted-foreground mb-6 sm:mb-8 text-pretty max-w-3xl leading-relaxed">
            A strong website helps you win more enquiries, look credible before the first call, and turn search traffic into customers. GEO Softech builds custom, SEO-ready, mobile-friendly sites for businesses in Nagpur — focused on leads, not templates. Explore our{" "}
            <Link href="/services/webdevelopment" className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]">
              web development services
            </Link>
            ,{" "}
            <Link href="/services/webdevelopment/services/ecommerce" className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]">
              e-commerce website development in Nagpur
            </Link>
            , and{" "}
            <Link href="#case-studies" className="font-medium text-[#00bf62] underline underline-offset-2 hover:text-[#00994e]">
              Nagpur website case studies
            </Link>
            .
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12">
          <Button 
              size="lg" 
              className="bg-[#00bf62] hover:bg-[#00bf62]/90 text-primary-foreground text-sm sm:text-base"
              onClick={() => setIsConsultationOpen(true)}
            >
              Get Free Consultation
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </Button>
            <Link
              href="/portfolio"
              className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-base"
            >
              View Our Portfolio
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#00bf62]/10 rounded-lg">
                <Users className="h-5 w-5 sm:h-6 sm:w-6 text-[#00bf62]" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">300+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Successful Projects</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#00bf62]/10 rounded-lg">
                <Award className="h-5 w-5 sm:h-6 sm:w-6 text-[#00bf62]" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">8+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#00bf62]/10 rounded-lg">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-[#00bf62]" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">Nagpur</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Based & Focused</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consultation Form Modal */}
      <ConsultationForm 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />
    </section>
  )
}
