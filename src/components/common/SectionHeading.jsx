import { motion } from 'framer-motion'

export default function SectionHeading({ title, subtitle, light = false, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`text-center mb-12 md:mb-16 ${className}`}
    >
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-tight ${
          light ? 'text-white' : 'text-primary-dark'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl mx-auto text-base md:text-lg leading-relaxed ${
            light ? 'text-white/80' : 'text-ink/70'
          }`}
        >
          {subtitle}
        </p>
      )}
      {/* decorative bar */}
      <div className="mt-5 flex justify-center gap-1.5">
        <span className="block h-1 w-8 rounded-full bg-brand-orange" />
        <span className="block h-1 w-16 rounded-full bg-primary" />
        <span className="block h-1 w-8 rounded-full bg-brand-yellow" />
      </div>
    </motion.div>
  )
}
