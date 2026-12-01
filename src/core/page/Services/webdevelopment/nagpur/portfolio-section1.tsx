"use client"

import { motion } from "framer-motion"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ExternalLink, TrendingUp, Zap, ShoppingCart } from "lucide-react"

const portfolioItems = [
  {
    id: 1,
    title: "Elima Waste Management",
    description: "Elima provides waste management and recycling solutions.",
    result: "Load 4.9s → 1.3s",
    resultType: "performance",
    tech: "Built with Next.js & Firebase",
    image: "/services/webdevelopment/elima.png",
    category: "Environmental",
    link: "https://elima.in",
  },
  {
    id: 2,
    title: "Texport International",
    description: "Texport International makes and exports woven & knitted garments like ladies’ and kids’ fashion from Mumbai, India",
    result: "Orders 12 → 36 / mo",
    resultType: "sales",
    tech: "Built with React & Node.js",
    image: "/services/webdevelopment/texport.png",
    category: "Apparel",
    link: "https://texportinternational.com",
  },
  {
    id: 3,
    title: "Genuine Filings",
    description: "Genuine Filings helps businesses with company registration, GST, tax compliance, and other legal filings.",
    result: "Enquiry form 8s → 2s",
    resultType: "performance",
    tech: "Built with Next.js & Stripe",
    image: "/services/webdevelopment/genuine-filings.png",
    category: "Business services",
    link: "https://genuinefilings.com",
  },
  {
    id: 4,
    title: "Finmates",
    description: "Finmates provides outsourced financial management and advisory services — acting as a virtual CFO",
    result: "Sign-ups 50 → 140 / mo",
    resultType: "growth",
    tech: "Built with Next.js & PostgreSQL",
    image: "/services/webdevelopment/finmates.png",
    category: "Finance",
    link: "https://finmates.in",
  },
  {
    id: 5,
    title: "Gyan Vihar",
    description: "Property listing website with advanced search filters",
    result: "Listing views 1x → 5x",
    resultType: "sales",
    tech: "Built with Next.js & MongoDB",
    image: "/services/webdevelopment/gyan-vihar.png",
    category: "Real Estate",
    link: "https://gyanvihar.org",
  },
  {
    id: 6,
    title: "NH Studioz",
    description: "NH Studioz is an Indian content house distributing films and media, showcasing latest releases and movie catalogs.",
    result: "LCP 3.8s → 1.1s",
    resultType: "performance",
    tech: "Built with Next.js & Firebase",
    image: "/services/webdevelopment/nh-studio.png",
    category: "Entertainment",
    link: "https://nhstudioz.tv",
  },
  {
    id: 7,
    title: "The Perfectory",
    description: "Complete redesign of online fashion store with modern UI/UX",
    result: "Leads 25 → 80 / mo",
    resultType: "growth",
    tech: "Built with Next.js & WooCommerce",
    image: "/services/webdevelopment/theperfectory.png",
    category: "E-commerce",
    link: "https://theperfectory.com",
  },
  {
    id: 8,
    title: "Aviation Legacy",
    description: "Aviation Legacy provides flight support services — such as flight planning, permits, ground support, catering, and navigation assistance.",
    result: "Mobile score 48 → 94",
    resultType: "performance",
    tech: "Built with Next.js & Firebase",
    image: "/services/webdevelopment/aviation-legacy.png",
    category: "Air services",
    link: "https://avnlegacy.aero",
  },
  {
    id: 9,
    title: "DBS Mintek",
    description: "DBS Mintek is a BPO firm providing inbound & outbound call center, email, chat support, and customer service outsourcing.",
    result: "Bounce 67% → 31%",
    resultType: "performance",
    tech: "Built with Next.js & Firebase",
    image: "/services/webdevelopment/DBS-mintek.png",
    category: "Telecom",
    link: "https://dbsmintek.com",
  },
]

const getResultIcon = (type: string) => {
  switch (type) {
    case "growth":
      return <TrendingUp className="w-4 h-4" />
    case "sales":
      return <ShoppingCart className="w-4 h-4" />
    case "performance":
      return <Zap className="w-4 h-4" />
    default:
      return <TrendingUp className="w-4 h-4" />
  }
}

const getResultGradient = (type: string) => {
  switch (type) {
    case "growth":
      return "bg-gradient-to-r from-green-500 to-emerald-500"
    case "sales":
      return "bg-gradient-to-r from-purple-500 to-pink-500"
    case "performance":
      return "bg-gradient-to-r from-blue-500 to-cyan-500"
    default:
      return "bg-gradient-to-r from-green-500 to-emerald-500"
  }
}

export default function PortfolioSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [clickedCard, setClickedCard] = useState<number | null>(null)

  const handleCardClick = (cardId: number) => {
    setClickedCard(clickedCard === cardId ? null : cardId)
  }

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-semibold text-black mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Our Work{" "}
            <span className="bg-gradient-to-r from-[#00be62] to-[#01bd64] bg-clip-text text-transparent">
              Speaks for Itself
            </span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
           From fintech platforms to fashion e-commerce — see how our web development and design work has delivered measurable business outcomes for clients across industries. 
          </motion.p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onHoverStart={() => setHoveredCard(item.id)}
              onHoverEnd={() => setHoveredCard(null)}
              onClick={() => handleCardClick(item.id)}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <motion.div
                  className="relative w-full h-[150%]"
                  animate={{
                    y: hoveredCard === item.id || clickedCard === item.id ? "-25%" : "0%",
                  }}
                  transition={{
                    duration: 2,
                    ease: "easeInOut",
                    type: "tween",
                  }}
                >
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={`${item.title} website project — ${item.category}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>

                {/* Result Tag */}
                <div className="absolute top-4 right-4 z-10">
                  <div
                    className={`${getResultGradient(item.resultType)} text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-lg max-w-[85%]`}
                  >
                    {getResultIcon(item.resultType)}
                    <span className="truncate">{item.result}</span>
                  </div>
                </div>

                {/* Category Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium">
                    {item.category}
                  </div>
                </div>

                {(hoveredCard === item.id || clickedCard === item.id) && (
                  <motion.div
                    className="absolute bottom-2 left-1/2 transform -translate-x-1/2 z-20 flex text-center items-center gap-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div onClick={() => window.open(item.link, "_blank")} className="bg-yellow-400/90 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
                      Full Page View
                    </div>
                    <div onClick={() => window.open(item.link, "_blank")} className="bg-white/90 backdrop-blur-sm text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
                     Visit
                    </div>

                  </motion.div>
                )}

                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredCard === item.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Hover Content */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-6 text-white"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{
                    y: hoveredCard === item.id ? 0 : 20,
                    opacity: hoveredCard === item.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xl font-bold mb-2">{item.title}</p>
                  <p className="text-gray-200 mb-3 text-sm leading-relaxed">{item.description}</p>
                  <p className="text-blue-300 text-sm font-medium">{item.tech}</p>
                </motion.div>
              </div>

              {/* Card Content (Always Visible) */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{item.tech}</span>
                  <motion.div
                    className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.1 }}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          className="text-center flex justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/portfolio"
              className="bg-gradient-to-r from-[#00be62] to-[#01bd64] hover:from-[#03c166] hover:to-[#03c166] text-white px-8 py-3 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group inline-flex items-center"
            >
              View Full Portfolio
              <span className="ml-2 group-hover:translate-x-1 transition-transform text-white">
                →
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
