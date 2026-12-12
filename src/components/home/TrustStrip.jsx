import { motion } from 'framer-motion'
import { Users, FileText, Headphones, UserCheck } from 'lucide-react'

const items = [
  { icon: Users, label: 'Support for Different Customer Segments' },
  { icon: FileText, label: 'Guidance for Loan Applications' },
  { icon: Headphones, label: 'Assistance Throughout the Process' },
  { icon: UserCheck, label: 'Personalised Financial Guidance' },
]

export default function TrustStrip() {
  return (
    <section className="relative -mt-1 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-semibold text-ink/80 leading-snug">{item.label}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
