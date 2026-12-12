import SectionHeading from '../common/SectionHeading'
import ServiceCard from '../common/ServiceCard'
import services from '../../data/services'

export default function ServicesSection() {
  return (
    <section id="services" className="section-light py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Financial Services"
          subtitle="Explore loan options designed for individuals, families, entrepreneurs, and businesses."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-7">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
