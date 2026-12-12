import business from '../../config/business'

export default function Logo({ className = '', size = 'md', light = false }) {
  const sizes = {
    sm: {
      img: 'w-9 h-9',
      title: 'text-base',
      sub: 'text-[11px]',
    },
    md: {
      img: 'w-11 h-11 md:w-12 md:h-12',
      title: 'text-lg md:text-xl',
      sub: 'text-xs',
    },
    lg: {
      img: 'w-13 h-13',
      title: 'text-xl md:text-2xl',
      sub: 'text-xs sm:text-sm',
    },
  }

  const s = sizes[size] || sizes.md

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/images/logo.jpeg"
        alt={`${business.name} – ${business.subtitle}`}
        className={`${s.img} rounded-full object-cover bg-white shadow-sm ring-1 ring-primary/15 shrink-0`}
      />

      <div className="leading-tight">
        <span
          className={`block font-heading font-extrabold tracking-tight ${s.title} ${
            light ? 'text-white' : 'text-primary-dark'
          }`}
        >
          {business.name}
        </span>
        <span
          className={`block font-medium mt-0.5 ${s.sub} ${
            light ? 'text-white/75' : 'text-primary/70'
          }`}
        >
          {business.subtitle}
        </span>
      </div>
    </div>
  )
}
