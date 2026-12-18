import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from '../common/Logo'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/#about' },
  { label: 'Our Services', to: '/#services' },
  { label: 'EMI Calculator', to: '/emi-calculator' },
  { label: 'Sanction Letter', to: '/sanction-letter' },
  { label: 'Why Choose Us', to: '/#why-us' },
  { label: 'Contact', to: '/#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMobileOpen(false)
  const solidHeader = scrolled || pathname !== '/'

  const isActive = (to) => {
    if (to === '/') return pathname === '/' && !hash
    if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1)
    return pathname === to
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-18">
        {/* Logo */}
        <Link to="/" onClick={close}>
          <Logo size="md" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive(l.to)
                    ? 'text-primary'
                    : 'text-ink/90 hover:text-primary'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          to="/#contact"
          className="hidden lg:inline-flex cta-gradient text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all whitespace-nowrap"
        >
          Apply Now
        </Link>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-primary/5 transition"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <ul className="flex flex-col py-4 px-6 gap-1">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={close}
                    className={`block py-3 text-base font-semibold transition-colors ${
                      isActive(l.to) ? 'text-primary' : 'text-ink hover:text-primary'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="mt-3">
                <Link
                  to="/#contact"
                  onClick={close}
                  className="block w-full text-center cta-gradient text-white font-bold py-3 rounded-full"
                >
                  Apply Now
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
