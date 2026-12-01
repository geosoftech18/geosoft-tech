"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react"

type CityTestimonial = {
  id: number
  name: string
  company: string
  role: string
  text: string
  avatar: string
  rating: number
  /** Direct Google / Clutch review URL when available */
  reviewUrl?: string
  reviewSource?: string
}

/** City-page testimonials only — genuine client reviews (not LinkedIn post comments). */
const testimonials: CityTestimonial[] = [
  {
    id: 1,
    name: "Mukesh Bansal",
    company: "Finsurily",
    role: "Founder & Owner",
    text: "Highly satisfied with Geo Softech’s services. Amar’s professionalism and pragmatism were commendable. Delivered beyond expectations, adding extra features within my tight budget. Highly recommended for future projects.",
    avatar: "/home/testimonial/testimonial-1.jpeg",
    rating: 5,
  },
  {
    id: 2,
    name: "Ramswaroop Choudhary",
    company: "Vrazacademy",
    role: "Founder & Owner",
    text: "Geo Softech has been working with us for 4–5 months. They have a great team of professionals, always ready to help and solve problems instantly. Amar sir has helped us a lot with innovative ideas and his skills. The whole team is very supportive.",
    avatar: "/home/testimonial/testimonial-2.jpeg",
    rating: 5,
  },
  {
    id: 3,
    name: "Smratti Sharrma",
    company: "Numerobiz",
    role: "Founder & Owner",
    text: "Geo Softech did a marvelous job designing my astrology website. They took the time to understand my concerns and crafted the site according to my needs. Amar and his team excel in communication and design. Highly recommended.",
    avatar: "/home/testimonial/testimonial-3.jpeg",
    rating: 5,
  },
  {
    id: 4,
    name: "Om Sharma",
    company: "ikauda",
    role: "CEO",
    text: "They are good at their job and latest technologies. They developed a very good site for my friend who is in the USA — very prompt on timeline and responsive.",
    avatar: "/home/testimonial/testimonial-4.jpeg",
    rating: 5,
  },
  {
    id: 5,
    name: "Indira Priyadarshini",
    company: "Icreativehub",
    role: "Founder",
    text: "Geo Softech nails custom websites with responsive design and SEO expertise — built to boost your visibility!",
    avatar: "/services/Indira Priyadarshini Dash.png",
    rating: 5,
  },
]

const clientLogos = [
  { name: "Lodha Group", logo: "/partners/p1.webp" },
  { name: "Slim feel", logo: "/partners/p2.webp" },
  { name: "framezOmania", logo: "/partners/p3.webp" },
{ name: "Dheera", logo: "/partners/p4.webp" },
{ name: "Stationery", logo: "/partners/p5.webp" },
{ name: "Digital Dhaba", logo: "/partners/p6.webp" },
{ name: "Muscle", logo: "/partners/p7.webp" },
]

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(3)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSlidesToShow(1)
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2)
      } else {
        setSlidesToShow(3)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = prev + 1
        // Reset to 0 when we reach the end of original testimonials
        if (next >= testimonials.length) {
          return 0
        }
        return next
      })
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Create extended testimonials array for continuous effect
  // We add testimonials before and after to create seamless loop
  const extendedTestimonials = [
    ...testimonials.slice(-slidesToShow), // Add last few items at the beginning
    ...testimonials,
    ...testimonials.slice(0, slidesToShow) // Add first few items at the end
  ]

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'd like to be your next success story. Can we discuss my project?")
    window.open(`https://wa.me/7776085112?text=${message}`, "_blank")
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <motion.div
          className="text-center mb-8 sm:mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-3 sm:mb-4 px-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-[#0ab865] to-[#00bf62] bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Real feedback from clients who worked with GEO Softech on website design and development.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative mb-12 sm:mb-16 lg:mb-20">
          <div className="overflow-hidden px-2 sm:px-4">
            <motion.div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${(currentSlide + slidesToShow) * (100 / slidesToShow)}%)`,
              }}
            >
              {extendedTestimonials.map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.id}-${index}`}
                  className={`flex-shrink-0 px-2 sm:px-4 ${
                    slidesToShow === 1 ? "w-full" : slidesToShow === 2 ? "w-1/2" : "w-1/3"
                  }`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="bg-[#00bf62]/10 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 sm:p-6 lg:p-8 h-full relative group hover:-translate-y-1 sm:hover:-translate-y-2">
                    {/* Rating Stars */}
                    <div className="flex mb-3 sm:mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6 italic">"{testimonial.text}"</p>

                    {/* Client Info */}
                    <div className="flex items-center">
                      <img
                        src={testimonial.avatar || "/services/webdevelopment/placeholder.svg"}
                        alt={`${testimonial.name}, ${testimonial.company}`}
                        className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover mr-3 sm:mr-4 border-2 border-gray-200"
                        loading="lazy"
                        width={64}
                        height={64}
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg truncate">{testimonial.name}</h3>
                        <p className="text-gray-600 text-xs sm:text-sm truncate">{testimonial.role}</p>
                        <p className="text-[#00bf62] font-medium text-xs sm:text-sm truncate">{testimonial.company}</p>
                        {testimonial.reviewUrl ? (
                          <Link
                            href={testimonial.reviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-gray-500 underline underline-offset-2 hover:text-[#00bf62]"
                          >
                            {testimonial.reviewSource || "View review"}
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows - Hidden on mobile */}
          <button
            onClick={prevSlide}
            className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-lg rounded-full p-2 lg:p-3 hover:bg-gray-50 transition-colors duration-200 z-10"
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
          </button>
          <button
            onClick={nextSlide}
            className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-lg rounded-full p-2 lg:p-3 hover:bg-gray-50 transition-colors duration-200 z-10"
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 sm:mt-8 space-x-1">
            {testimonials.map((_, index) => (
              <div
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`rounded-full transition-colors duration-200 cursor-pointer ${
                  currentSlide === index ? "bg-[#00bf62]" : "bg-gray-300"
                }`}
                style={{ 
                  width: '8px', 
                  height: '8px',
                  minWidth: '8px',
                  minHeight: '8px',
                  maxWidth: '8px',
                  maxHeight: '8px'
                }}
              />
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <motion.div
          className="text-center mb-8 sm:mb-12 lg:mb-16 px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={handleWhatsApp}
            className="bg-gradient-to-r from-[#00bf62] to-[#04bf63] hover:from-[#04bf63] hover:to-[#00bf62] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-sm sm:text-base lg:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto"
          >
            Want to be our next success story? → Let's Talk
          </button>
        </motion.div>

        {/* Client Logos Strip */}
        <motion.div
          className="text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 font-medium">Trusted by leading brands worldwide</p>

          <div className="relative overflow-hidden">
            <motion.div
              className="flex space-x-2 sm:space-x-4 lg:space-x-4 items-center justify-center"
              animate={{ x: [0, -100] }}
              transition={{
                x: {
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              }}
            >
              {[...clientLogos, ...clientLogos].map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
                >
                  <img
                    src={client.logo || "/services/webdevelopment/placeholder.svg"}
                    alt={`${client.name} logo`}
                    className="h-8 sm:h-10 lg:h-16 w-auto object-contain"
                    loading="lazy"
                    width={128}
                    height={64}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
