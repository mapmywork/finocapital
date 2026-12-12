import { motion } from 'framer-motion'

export default function CTAButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer select-none'

  const variants = {
    primary: 'cta-gradient text-white shadow-lg shadow-brand-red/25 hover:shadow-xl hover:shadow-brand-red/30 focus:ring-brand-red',
    secondary: 'bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white focus:ring-primary',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-primary focus:ring-white',
    ghost: 'text-primary hover:bg-primary/10 focus:ring-primary',
  }

  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-7 py-3 text-base',
    lg: 'px-9 py-4 text-lg',
  }

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  const inner = (
    <>
      {children}
      {Icon && <Icon className="w-5 h-5" />}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className={cls}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        {...rest}
      >
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button
      type="button"
      className={cls}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      {...rest}
    >
      {inner}
    </motion.button>
  )
}
