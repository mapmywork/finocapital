import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Phone, MessageCircle, Check } from 'lucide-react'
import business from '../../config/business'

const highlights = [
  'Fast Application Assistance',
  'Easy & Hassle-Free Process',
  'Minimal Documentation',
  '7+ Loan Categories',
]

const slides = [
  {
    src: '/images/posters/personal-loan.jpeg',
    title: 'Personal Loan',
    alt: 'FINO CAPITAL Personal Loan poster',
  },
  {
    src: '/images/posters/business-loan.jpeg',
    title: 'Business Loan',
    alt: 'FINO CAPITAL Business Loan poster',
  },
  {
    src: '/images/posters/woman-loan.jpeg',
    title: 'Woman Loan',
    alt: 'FINO CAPITAL Woman Loan poster',
  },
  {
    src: '/images/posters/home-loan.jpeg',
    title: 'Home Loan',
    alt: 'FINO CAPITAL Home Loan poster',
  },
  {
    src: '/images/posters/vehicle-loan.jpeg',
    title: 'Vehicle Loan',
    alt: 'FINO CAPITAL Vehicle Loan poster',
  },
  {
    src: '/images/posters/gold-loan.jpeg',
    title: 'Gold Loan',
    alt: 'FINO CAPITAL Gold Funds Loan poster',
  },
  {
    src: '/images/posters/agricultural-loan.jpeg',
    title: 'Agricultural Loan',
    alt: 'FINO CAPITAL Agricultural Loan poster',
  },
]

export default function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, 2800)
    return () => clearInterval(id)
  }, [paused])

  const whatsappNumber = business.whatsapp.replace(/\D/g, '')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(business.whatsappMessage)}`

  return (
    <section
      id="home"
      className="relative bg-white overflow-hidden pt-24 pb-14 md:pt-28 md:pb-20 lg:min-h-[640px] flex items-center border-b border-gray-100"
    >
      {/* Subtle angled light surface panel on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 right-0 w-[44%] bg-surface pointer-events-none [clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* ───── LEFT COLUMN ───── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Brand pill */}
            <div className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-primary-dark text-white text-xs sm:text-sm font-semibold tracking-wide">
              <img
                src="/images/logo.jpeg"
                alt={business.name}
                className="w-6 h-6 rounded-full object-cover bg-white shrink-0"
              />
              <span>{business.tagline}</span>
            </div>

            {/* Main headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-primary-dark leading-[1.1] tracking-tight">
              Financial Support for
              <br />
              Your Next Big Step
            </h1>

            {/* Highlight sub-headline */}
            <p className="text-xl sm:text-2xl font-bold text-brand-orange">
              Fast &amp; Transparent Loan Assistance
            </p>

            {/* Supporting copy */}
            <p className="text-ink/70 text-base sm:text-lg leading-relaxed max-w-xl">
              Get reliable guidance for personal, business, home, vehicle, gold, and
              agricultural loans tailored to your goals with {business.name}.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary hover:bg-primary-dark text-white text-sm sm:text-base font-semibold shadow-sm hover:shadow-md transition"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`tel:${business.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-ink/20 bg-white text-primary-dark text-sm sm:text-base font-semibold hover:border-primary hover:text-primary transition"
              >
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-emerald-600/50 bg-white text-emerald-700 text-sm sm:text-base font-semibold hover:bg-emerald-50 hover:border-emerald-600 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* 2-column feature highlights */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-2 max-w-xl">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-ink/75">
                  <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Disclaimer */}
            <p className="text-xs text-ink/50 pt-1">
              *Subject to applicable lender terms, eligibility and documentation.
            </p>
          </motion.div>

          {/* ───── RIGHT COLUMN — POSTER SHOWCASE ───── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div
              className="relative max-w-[430px] mx-auto"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* Top-right floating label */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-4 z-20 bg-white rounded-xl px-4 py-2.5 shadow-lg border border-gray-100">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-bold text-primary-dark">
                  {slides[active].title}
                </span>
              </div>

              {/* Main square card */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-white shadow-[0_20px_50px_rgba(7,27,80,0.12)] border border-primary/10">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={slides[active].src}
                    src={slides[active].src}
                    alt={slides[active].alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Bottom scrim & dots */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-primary-dark/55 to-transparent pointer-events-none" />
                <div
                  className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Loan showcase slides"
                >
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`Show ${slide.title}`}
                      aria-selected={idx === active}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === active ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom-left floating label */}
              <div className="hidden sm:block absolute -bottom-4 -left-4 z-20 bg-white rounded-xl px-4 py-3 shadow-lg border border-gray-100">
                <p className="text-xs font-bold text-primary-dark leading-snug">
                  Personalised Guidance
                </p>
                <p className="text-[11px] text-ink/60 mt-0.5">
                  Multiple loan options
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
