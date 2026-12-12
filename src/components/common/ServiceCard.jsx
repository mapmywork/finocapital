import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ service, index }) {
  const Icon = service.icon
  const [imgError, setImgError] = useState(false)

  const scrollToContact = (category) => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    // attempt to pre-select loan category
    setTimeout(() => {
      const sel = document.querySelector('select[name="loanCategory"]')
      if (sel) {
        sel.value = category
        sel.dispatchEvent(new Event('change', { bubbles: true }))
      }
    }, 600)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
      {/* image */}
      <div className="relative h-44 overflow-hidden bg-surface">
        {imgError ? (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${service.color}22 0%, ${service.color}44 100%)`,
            }}
          >
            <Icon className="w-14 h-14 opacity-80" style={{ color: service.color }} />
          </div>
        ) : (
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {/* icon badge */}
        <div
          className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
          style={{ background: service.color }}
        >
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-primary-dark">{service.title}</h3>
        <p className="text-sm font-kannada text-primary/70 mb-2">{service.kannadaTitle}</p>
        <p className="text-sm text-ink/70 leading-relaxed flex-1">{service.description}</p>

        <div className="mt-4 flex gap-3">
          <button
            onClick={() => scrollToContact(service.title)}
            className="flex-1 cta-gradient text-white text-sm font-semibold py-2.5 rounded-full hover:opacity-90 transition cursor-pointer"
          >
            Apply Now
          </button>
          <button
            onClick={() => scrollToContact(service.title)}
            className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark transition cursor-pointer"
          >
            Learn More <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
