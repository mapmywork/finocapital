import { motion } from 'framer-motion'
import { UserCheck, Layers, ClipboardList, HeartHandshake } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'

const features = [
  {
    icon: UserCheck,
    title: 'Personalised Assistance',
    desc: 'Understand your requirements and explore relevant loan options.',
  },
  {
    icon: Layers,
    title: 'Multiple Loan Categories',
    desc: 'Explore financing options for personal, business, housing, and agricultural needs.',
  },
  {
    icon: ClipboardList,
    title: 'Simple Application Guidance',
    desc: 'Get assistance understanding the documentation and application process.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Support',
    desc: 'Receive guidance and updates throughout the enquiry and application journey.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Your Trusted Financial Partner"
          subtitle="We aim to make exploring loan opportunities simpler through clear communication, personalised guidance, and application assistance."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300 border border-primary/5"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-brand-orange" />
                </div>
                <h3 className="font-bold text-lg text-primary-dark mb-2">{f.title}</h3>
                <p className="text-sm text-ink/70 leading-relaxed">{f.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
