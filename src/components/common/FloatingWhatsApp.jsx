import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import business from '../../config/business'

export default function FloatingWhatsApp() {
  const whatsappNumber = business.whatsapp.replace(/\D/g, '')
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(business.whatsappMessage)}`

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow cursor-pointer"
    >
      <MessageCircle className="w-7 h-7" />
    </motion.a>
  )
}
