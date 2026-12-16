import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import business from '../../config/business'

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().email('Enter a valid email').or(z.literal('')).optional(),
  city: z.string().min(2, 'Please enter your city or location'),
  loanCategory: z.string().min(1, 'Please select a loan category'),
  loanAmount: z.string().min(1, 'Please enter the required loan amount'),
  employmentType: z.string().min(2, 'Please enter your employment or business type'),
  message: z.string().optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the privacy policy' }),
  }),
})

const loanCategories = [
  'Personal Loan',
  'Woman Loan',
  'Business Loan',
  'Home Loan',
  'Vehicle Loan',
  'Gold Loan',
  'Agricultural Loan',
  'Mortgage Loan',
  'Other',
]

function Field({ label, error, children, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink/80 mb-1.5">
        {label}
        {required && <span className="text-brand-red ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-brand-red">{error.message}</p>}
    </div>
  )
}

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { consent: false },
  })

  const onSubmit = async (data) => {
    // ── Backend integration placeholder ──
    // Replace this with your actual API endpoint:
    // await fetch('/api/enquiry', { method: 'POST', body: JSON.stringify(data) })
    console.log('Enquiry submitted:', data)

    // Simulate network
    await new Promise((r) => setTimeout(r, 800))

    // NOTE: In production, only show success after the backend confirms acceptance
    setSubmitted(true)
    reset()
  }

  const inputCls =
    'w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition'

  return (
    <section id="contact" className="relative hero-gradient py-16 md:py-24 overflow-hidden">
      {/* decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary-light/10 -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Let's Find the Right Financial Solution for You"
          subtitle="Share your requirement with us. Our team can help you understand the next steps."
          light
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8 text-white"
          >
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-0.5">Call Us</p>
                  <a href={`tel:${business.phone}`} className="text-white/80 hover:text-brand-yellow transition text-sm">
                    {business.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-0.5">Email Us</p>
                  <a href={`mailto:${business.email}`} className="text-white/80 hover:text-brand-yellow transition text-sm">
                    {business.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-0.5">Visit Us</p>
                  <p className="text-white/80 text-sm">{business.address}</p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
              <p className="text-sm leading-relaxed text-white/80">
                Our team is available to discuss your requirements and help you understand the
                application process. No commitment is required at the enquiry stage.
              </p>
            </div>
          </motion.div>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-2xl p-6 md:p-8"
          >
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-green-50 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-primary-dark">Enquiry Submitted!</h3>
                <p className="text-sm text-ink/70 max-w-sm mx-auto">
                  Thank you for reaching out. Our team will contact you shortly to discuss your
                  requirements.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-semibold text-primary hover:text-primary-dark transition cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full Name" error={errors.fullName} required>
                    <input {...register('fullName')} className={inputCls} placeholder="Your full name" />
                  </Field>
                  <Field label="Mobile Number" error={errors.mobile} required>
                    <input {...register('mobile')} className={inputCls} placeholder="10-digit mobile number" inputMode="numeric" />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Email Address" error={errors.email}>
                    <input {...register('email')} type="email" className={inputCls} placeholder="email@example.com" />
                  </Field>
                  <Field label="City / Location" error={errors.city} required>
                    <input {...register('city')} className={inputCls} placeholder="Your city" />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Loan Category" error={errors.loanCategory} required>
                    <select {...register('loanCategory')} name="loanCategory" className={inputCls}>
                      <option value="">Select a category</option>
                      {loanCategories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Required Loan Amount" error={errors.loanAmount} required>
                    <input {...register('loanAmount')} className={inputCls} placeholder="e.g. ₹5,00,000" />
                  </Field>
                </div>

                <Field label="Employment / Business Type" error={errors.employmentType} required>
                  <input {...register('employmentType')} className={inputCls} placeholder="e.g. Salaried, Self-employed, Business owner" />
                </Field>

                <Field label="Message" error={errors.message}>
                  <textarea {...register('message')} rows={3} className={inputCls} placeholder="Any additional details…" />
                </Field>

                {/* Consent */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    {...register('consent')}
                    id="consent"
                    className="mt-1 w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <label htmlFor="consent" className="text-xs text-ink/60 leading-relaxed">
                    I agree to the{' '}
                    <a href="#" className="text-primary underline">Privacy Policy</a> and consent
                    to FINO CAPITAL contacting me regarding my enquiry.
                  </label>
                </div>
                {errors.consent && <p className="text-xs text-brand-red -mt-3">{errors.consent.message}</p>}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cta-gradient text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? 'Submitting…' : 'Submit Enquiry'}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
