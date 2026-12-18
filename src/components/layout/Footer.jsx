import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import Logo from '../common/Logo'
import business from '../../config/business'

const quickLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'About Us', to: '/#about' },
  { label: 'Our Services', to: '/#services' },
  { label: 'EMI Calculator', to: '/emi-calculator' },
  { label: 'Sanction Letter', to: '/sanction-letter' },
  { label: 'Contact Us', to: '/#contact' },
]

const loanLinks = [
  'Personal Loan',
  'Woman Loan',
  'Business Loan',
  'Home Loan',
  'Vehicle Loan',
  'Gold Loan',
  'Agricultural Loan',
  'Mortgage Loan',
]

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Logo size="lg" light />
            <p className="text-white/60 text-sm leading-relaxed mt-3">
              {business.tagline}
            </p>
            <p className="text-white/50 text-xs leading-relaxed">
              {business.subtitle}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-brand-yellow mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/70 hover:text-brand-yellow transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Loan services */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-brand-yellow mb-4">
              Loan Services
            </h4>
            <ul className="space-y-2.5">
              {loanLinks.map((l) => (
                <li key={l}>
                  <Link to="/#services" className="text-sm text-white/70 hover:text-brand-yellow transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-brand-yellow mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-brand-orange shrink-0" />
                <a href={`tel:${business.phone}`} className="text-sm text-white/70 hover:text-white transition">
                  {business.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-brand-orange shrink-0" />
                <a href={`mailto:${business.email}`} className="text-sm text-white/70 hover:text-white transition">
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-orange shrink-0" />
                <span className="text-sm text-white/70">{business.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-10 pt-8">
          {/* Disclaimer */}
          <p className="text-xs text-white/40 leading-relaxed max-w-4xl mx-auto text-center mb-6">
            {business.disclaimer}
          </p>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>© {business.copyrightYear} {business.name}. All Rights Reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
