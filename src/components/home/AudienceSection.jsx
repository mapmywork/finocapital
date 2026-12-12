import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'

const audiences = [
  {
    title: 'Women Entrepreneurs',
    desc: 'Financial assistance options for women starting or expanding a business, including SHG members.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&q=80',
  },
  {
    title: 'Business Owners',
    desc: 'Explore financing for working capital, expansion, equipment, and other business requirements.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80',
  },
  {
    title: 'Salaried & Self-Employed',
    desc: 'Loan options for individuals seeking personal, home, or vehicle financing.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80',
  },
  {
    title: 'Farmers & Agricultural Businesses',
    desc: 'Financing support for agricultural activities, equipment, and farming requirements.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=500&q=80',
  },
]

export default function AudienceSection() {
  return (
    <section className="section-light py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Financial Solutions for Different Needs"
          subtitle="We serve a wide range of customers — from women entrepreneurs and business owners to salaried professionals and farmers."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] shadow-md hover:shadow-xl transition-shadow bg-primary-dark"
            >
              <img
                src={a.image}
                alt={a.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-bold text-lg mb-1">{a.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{a.desc}</p>
                <a
                  href="#contact"
                  className="mt-3 inline-block text-brand-yellow text-sm font-semibold hover:text-brand-orange transition-colors"
                >
                  Enquire Now →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
