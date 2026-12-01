"use client"

import React, { useState } from "react"
import { Button}  from "@/core/components/ui/button"
import { Card, CardContent } from "@/core/components/card"
import { Phone, Mail, MessageCircle, ArrowRight, CheckCircle, ChevronDown, MapPin } from "lucide-react"
import { countries } from "./countries-data"

const benefits = [
  "Free consultation and project analysis",
  "Custom solutions tailored to your business",
  "SEO-optimized and mobile-responsive design",
  "Ongoing support and maintenance",
  "Competitive pricing with flexible packages",
  "Local Nagpur delivery with proven process",
]


function InternationalPhoneInput({
  onPhoneChange,
}: {
  onPhoneChange?: (phone: string) => void;
}) {
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const [phoneNumber, setPhoneNumber] = useState("")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest('.phone-input-container')) {
        setIsDropdownOpen(false)
      }
    }

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isDropdownOpen])

  const handlePhoneChange = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, "")

    // Auto-detect country based on number pattern
    if (digits.length > 0) {
      // Try to detect country by dial code
      const detectedCountry = countries.find((country) => {
        const dialCode = country.dialCode.replace("+", "")
        return digits.startsWith(dialCode) && dialCode.length > 1
      })

      if (detectedCountry && detectedCountry.code !== selectedCountry.code) {
        setSelectedCountry(detectedCountry)
        // Remove the dial code from the phone number
        const dialCode = detectedCountry.dialCode.replace("+", "")
        const phoneWithoutDialCode = digits.replace(dialCode, "")
        setPhoneNumber(phoneWithoutDialCode)
        onPhoneChange?.(phoneWithoutDialCode ? detectedCountry.dialCode + phoneWithoutDialCode : "")
        return
      }

      // If no country detected by dial code, try pattern matching
      if (digits.length > 3) {
        const patternDetectedCountry = countries.find((country) => {
          const withoutDialCode = digits.replace(country.dialCode.replace("+", ""), "")
          return country.pattern.test(withoutDialCode)
        })

        if (patternDetectedCountry && patternDetectedCountry.code !== selectedCountry.code) {
          setSelectedCountry(patternDetectedCountry)
        }
      }
    }

    setPhoneNumber(digits)
    onPhoneChange?.(digits ? selectedCountry.dialCode + digits : "")
  }

  const formatPhoneNumber = (number: string) => {
    if (selectedCountry.code === "IN" && number.length === 10) {
      return `${number.slice(0, 5)} ${number.slice(5)}`
    }
    if (selectedCountry.code === "US" && number.length === 10) {
      return `(${number.slice(0, 3)}) ${number.slice(3, 6)}-${number.slice(6)}`
    }
    if (selectedCountry.code === "GB" && number.length === 10) {
      return `${number.slice(0, 4)} ${number.slice(4, 7)} ${number.slice(7)}`
    }
    if (selectedCountry.code === "AU" && number.length === 9) {
      return `${number.slice(0, 4)} ${number.slice(4, 7)} ${number.slice(7)}`
    }
    return number
  }

  const getFullPhoneNumber = () => {
    return selectedCountry.dialCode + phoneNumber
  }

  React.useEffect(() => {
    onPhoneChange?.(phoneNumber ? getFullPhoneNumber() : "")
  }, [selectedCountry, phoneNumber, onPhoneChange])

  return (
    <div className="relative phone-input-container">
      <div className="flex">
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-3 bg-background border border-border border-r-0 rounded-l-lg text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-[#00bf62] transition-colors"
          >
            <img 
              src={selectedCountry.flag} 
              alt={`${selectedCountry.name} flag`}
              className="w-5 h-4 sm:w-6 sm:h-5 object-cover rounded-sm"
            />
            <span className="text-xs sm:text-sm font-medium">{selectedCountry.dialCode}</span>
            <ChevronDown className={`h-3 w-3 sm:h-4 sm:w-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 z-50 w-64 sm:w-72 mt-1 bg-background border border-border rounded-lg shadow-xl max-h-60 sm:max-h-80 overflow-y-auto">
              <div className="p-2">
                <div className="text-xs text-muted-foreground mb-2 px-2">Select Country</div>
                {countries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => {
                      setSelectedCountry(country)
                      setIsDropdownOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-muted focus:bg-muted focus:outline-none rounded-md transition-colors ${
                      selectedCountry.code === country.code ? 'bg-muted/50' : ''
                    }`}
                  >
                    <img 
                      src={country.flag} 
                      alt={`${country.name} flag`}
                      className="w-5 h-4 object-cover rounded-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{country.name}</div>
                      <div className="text-xs text-muted-foreground">{country.dialCode}</div>
                    </div>
                    {selectedCountry.code === country.code && (
                      <div className="w-2 h-2 bg-[#00bf62] rounded-full"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <input
          type="tel"
          value={formatPhoneNumber(phoneNumber)}
          onChange={(e) => handlePhoneChange(e.target.value)}
          placeholder={`Enter phone number`}
          className="flex-1 p-3 rounded-r-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#00bf62] text-sm sm:text-base transition-colors"
        />
      </div>
      
      {/* Display full phone number */}
      {phoneNumber && (
        <div className="mt-2 text-xs text-muted-foreground">
          Full number: {getFullPhoneNumber()}
        </div>
      )}
    </div>
  )
}

export function CTASection() {
  const [phoneInputKey, setPhoneInputKey] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    description: "",
  })

  const serviceMap: Record<string, string> = {
    "website-design": "Website Design",
    ecommerce: "E-commerce Development",
    seo: "SEO Services",
    redesign: "Website Redesign",
    maintenance: "Website Maintenance",
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    if (!formData.name || !formData.email || !formData.phone || !formData.service) {
      alert("Please fill in all required fields.")
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const selectedService = serviceMap[formData.service] || "Website Design"
      const response = await fetch("/api/form-submission", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: "",
          projectType: selectedService,
          budget: "Not specified",
          timeline: "Not specified",
          message: formData.description || "",
          selectedService,
          formSource: "contact-form-section",
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus("success")

        if (result.whatsappUrl) {
          window.open(result.whatsappUrl, "_blank")
        }

        alert("Thank you! We'll contact you soon.")

        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          description: "",
        })
        setPhoneInputKey((prev) => prev + 1)
      } else {
        setSubmitStatus("error")
        alert("Submission failed. Please try again.")
      }
    } catch (err) {
      console.error("Nagpur CTA submission error:", err)
      setSubmitStatus("error")
      alert("Submission failed. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-[#00bf62] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-semibold mb-4 text-balance text-white">
            Ready to Build Your Digital Presence?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto text-pretty">
            Looking for a trusted website designing company in Nagpur? GEO Softech delivers websites that look
            professional and grow enquiries — with clear pricing, timelines, and local support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">
                Talk to Our Team About Your Project
              </h3>
              <p className="text-sm sm:text-base text-primary-foreground/90 mb-6">
                Whether you are a startup, SME, or enterprise, we help turn your website into a reliable lead channel.
              </p>
              <div className="space-y-3 sm:space-y-4 mb-6">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-white flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-primary-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-white shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Nagpur office</p>
                  <p className="text-sm text-primary-foreground/90">
                    3 Floor, P.R. Sathe Marg, Near Devi Ahilya Mandir, Dhantoli, Nagpur-440012
                  </p>
                  <p className="text-sm text-primary-foreground/90 mt-1">
                    Consultations available by phone, WhatsApp, or video call.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-white shrink-0" />
                <a href="tel:+917776085112" className="font-semibold text-white hover:underline">
                  +91 77760 85112
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-white shrink-0" />
                <a href="mailto:info@geosoftech.com" className="font-semibold text-white hover:underline">
                  info@geosoftech.com
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/20 bg-white shadow-lg">
              <iframe
                title="GEO Softech Nagpur office — Dhantoli"
                src="https://www.google.com/maps?q=P.R.%20Sathe%20Marg%2C%20Near%20Devi%20Ahilya%20Mandir%2C%20Dhantoli%2C%20Nagpur%20440012&output=embed"
                className="h-56 w-full border-0 sm:h-64"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="bg-yellow-600 hover:bg-yellow-600/90 text-white text-sm sm:text-base"
                onClick={() => window.open("tel:+917776085112", "_blank")}
              >
                <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-white" />
                Call Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent text-sm sm:text-base"
                onClick={() => window.open("https://wa.me/917776085112", "_blank")}
              >
                <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-white hover:text-black" />
                WhatsApp Chat
              </Button>
            </div>
          </div>

          <Card className="bg-background/95 backdrop-blur border-primary-foreground/20">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
                Get Your Free Consultation
              </h3>
              <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(ev) => setFormData((prev) => ({ ...prev, name: ev.target.value }))}
                    placeholder="Your Name"
                    className="w-full p-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(ev) => setFormData((prev) => ({ ...prev, email: ev.target.value }))}
                    placeholder="Email Address"
                    className="w-full p-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
                  />
                </div>
                <div>
                  <InternationalPhoneInput
                    key={phoneInputKey}
                    onPhoneChange={(phone) => setFormData((prev) => ({ ...prev, phone }))}
                  />
                </div>
                <div>
                  <select
                    value={formData.service}
                    onChange={(ev) => setFormData((prev) => ({ ...prev, service: ev.target.value }))}
                    className="w-full p-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-[#00bf62] text-sm sm:text-base"
                  >
                    <option value="">Select Service</option>
                    <option value="website-design">Website Design</option>
                    <option value="ecommerce">E-commerce Development</option>
                    <option value="seo">SEO Services</option>
                    <option value="redesign">Website Redesign</option>
                    <option value="maintenance">Website Maintenance</option>
                  </select>
                </div>
                <div>
                  <textarea
                    value={formData.description}
                    onChange={(ev) => setFormData((prev) => ({ ...prev, description: ev.target.value }))}
                    placeholder="Tell us about your project..."
                    rows={4}
                    className="w-full p-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#00bf62] resize-none text-sm sm:text-base"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#00bf62] hover:bg-[#00bf62]/90 text-primary-foreground text-sm sm:text-base"
                  disabled={isSubmitting}
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </Button>
              </form>

              {submitStatus === "error" && (
                <p className="mt-3 text-sm text-red-600">Something went wrong. Please try again.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
