import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import CTAButton from '../common/CTAButton'

const points = [
  'Simple and transparent guidance',
  'Support for personal, business, and agricultural financing',
  'Women-focused loan assistance',
  'Customer-first approach at every step',
]

export default function AboutSection() {
  return (
    <section id="about" className="section-light py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex-1 relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700&q=80"
                alt="FINO CAPITAL team discussion"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/40 to-transparent" />
            </div>
            {/* floating card */}
            <div className="absolute -bottom-6 -right-4 md:right-8 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-orange/10 flex items-center justify-center">
                <span className="text-brand-orange font-extrabold text-lg">✓</span>
              </div>
              <div>
                <p className="text-sm font-bold text-primary-dark">Customer-Focused</p>
                <p className="text-xs text-ink/60">Guidance you can trust</p>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex-1 space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark leading-tight">
              A Financial Partner for Your Next Step
            </h2>
            <p className="text-ink/70 leading-relaxed">
              At FINO CAPITAL, we believe financial guidance should be simple, transparent, and
              accessible. We help individuals, entrepreneurs, and businesses explore different loan
              opportunities and understand the application process.
            </p>
            <p className="text-ink/70 leading-relaxed">
              From business and home financing to agricultural and women-focused loan options, our
              goal is to make the journey easier through personalised assistance and
              customer-focused support.
            </p>

            <ul className="space-y-3">
              {points.map((p, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                  <span className="text-sm font-medium text-ink/80">{p}</span>
                </li>
              ))}
            </ul>

            <CTAButton href="#contact">Know More / Contact Us</CTAButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
