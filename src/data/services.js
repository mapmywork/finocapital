import {
  Wallet,
  Briefcase,
  Home,
  Car,
  Gem,
  Wheat,
  Building2,
  Heart,
} from 'lucide-react'

const services = [
  {
    id: 'personal-loan',
    title: 'Personal Loan',
    kannadaTitle: 'ವೈಯುಕ್ತಿಕ ಸಾಲ',
    icon: Wallet,
    color: '#0756C7',
    description:
      'Explore personal financing options for medical, wedding, education, travel, or urgent household needs with flexible repayment guidance.',
    image: '/images/personal-loan.jpg',
  },
  {
    id: 'woman-loan',
    title: 'Woman Loan',
    kannadaTitle: 'ಮಹಿಳಾ ಸಾಲ',
    icon: Heart,
    color: '#E91D25',
    description:
      'Explore financial assistance options for eligible women entrepreneurs, self-employed individuals, and self-help groups.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
  },
  {
    id: 'business-loan',
    title: 'Business Loan',
    kannadaTitle: 'ವ್ಯವಹಾರ ಸಾಲ',
    icon: Briefcase,
    color: '#0756C7',
    description:
      'Explore business financing options to support working capital, business expansion, equipment purchases, and other eligible business requirements.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
  },
  {
    id: 'home-loan',
    title: 'Home Loan',
    kannadaTitle: 'ಗೃಹ ಸಾಲ',
    icon: Home,
    color: '#087CEB',
    description:
      'Explore financing options for purchasing, constructing, or improving a home, subject to lender eligibility and terms.',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80',
  },
  {
    id: 'vehicle-loan',
    title: 'Vehicle Loan',
    kannadaTitle: 'ವಾಹನ ಸಾಲ',
    icon: Car,
    color: '#F58220',
    description:
      'Explore vehicle financing options for eligible personal or business transportation needs.',
    image: '/images/vehicle-loan.jpg',
  },
  {
    id: 'gold-loan',
    title: 'Gold Loan',
    kannadaTitle: 'ಚಿನ್ನದ ಸಾಲ',
    icon: Gem,
    color: '#FFD52A',
    description:
      'Explore loan options secured against eligible gold assets, subject to the lender\'s valuation and terms.',
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&q=80',
  },
  {
    id: 'agricultural-loan',
    title: 'Agricultural Loan',
    kannadaTitle: 'ಕೃಷಿ ಸಾಲ',
    icon: Wheat,
    color: '#27AE60',
    description:
      'Explore financing options for eligible agricultural activities, equipment, and farming requirements.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80',
  },
  {
    id: 'mortgage-loan',
    title: 'Mortgage Loan',
    kannadaTitle: 'ಅಡಮಾನ್ ಸಾಲ',
    icon: Building2,
    color: '#8E44AD',
    description:
      'Explore financing options against eligible property, subject to valuation and lender requirements.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
  },
]

export default services
