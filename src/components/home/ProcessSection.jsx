import { motion } from 'framer-motion'
import { MessageSquare, PhoneCall, FileCheck, Send } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'

const steps = [
  {
    icon: MessageSquare,
    title: 'Share Your Requirement',
    desc: 'Tell us what kind of loan you are exploring and the amount you need.',
  },
  {
    icon: PhoneCall,
    title: 'Initial Discussion',
    desc: 'Our team understands your requirement and discusses potentially relevant options.',
  },
  {
    icon: FileCheck,
    title: 'Documentation',
    desc: 'Receive guidance about the documents required for the relevant application.',
  },
  {
    icon: Send,
    title: 'Application Assistance',
    desc: 'Get support navigating the application and subsequent communication with the relevant lender.',
  },
]

export default function ProcessSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Your Loan Journey, Made Simpler"
          subtitle="A straightforward process to help you explore your financing options."
        />

        {/* Desktop horizontal */}
        <div className="hidden md:grid grid-cols-4 gap-6 relative">
          {/* connector line */}
          <div className="absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary via-primary-light to-primary hidden md:block" />

          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="relative z-10 w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg mb-5">
                  <Icon className="w-8 h-8 text-white" />
                  <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-brand-orange text-white text-xs font-bold flex items-center justify-center shadow">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-bold text-primary-dark text-base mb-2">{s.title}</h3>
                <p className="text-sm text-ink/70 leading-relaxed">{s.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden space-y-8 relative pl-10">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary-light" />
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative"
              >
                <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow z-10">
                  <span className="text-white text-xs font-bold">{i + 1}</span>
                </div>
                <div className="bg-surface rounded-xl p-4 border border-primary/5">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-primary-dark">{s.title}</h3>
                  </div>
                  <p className="text-sm text-ink/70 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Disclaimer */}
        <p className="mt-10 text-center text-xs text-ink/50 max-w-3xl mx-auto">
          Final eligibility, approval, interest rates, and disbursement are determined by the
          applicable lender based on their policies and assessment of the applicant.
        </p>
      </div>
    </section>
  )
}
