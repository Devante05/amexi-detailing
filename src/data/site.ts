export interface NavLink {
  label: string
  href: string
}

export interface Service {
  icon: 'sparkles' | 'shield' | 'droplets' | 'wrench' | 'sun' | 'car'
  title: string
  description: string
  points: string[]
}

export interface Package {
  name: string
  price: string
  unit: string
  tagline: string
  featured?: boolean
  features: string[]
  cta: string
}

export interface Testimonial {
  name: string
  role: string
  quote: string
  initials: string
}

export const company = {
  name: 'Amexi Detailing',
  tagline: 'Premium mobile car detailing',
  phone: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  email: 'hello@amexidetailing.com',
  emailHref: 'mailto:hello@amexidetailing.com',
  serviceArea: 'Serving the metro area — we come to you',
  hours: 'Mon–Sat · 8:00am – 7:00pm',
  instagram: 'https://www.instagram.com/amexidetailing',
  instagramHandle: '@amexidetailing',
}

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
]

export const services: Service[] = [
  {
    icon: 'sparkles',
    title: 'Full Interior Detail',
    description:
      'Deep-clean every surface — carpets, leather, vents, and crevices — until the cabin feels factory-fresh.',
    points: ['Steam & extraction', 'Leather clean + condition', 'Odor elimination'],
  },
  {
    icon: 'shield',
    title: 'Ceramic Coating',
    description:
      'A durable, hydrophobic layer that locks in gloss and protects your paint from UV, water spots, and contaminants.',
    points: ['Multi-year protection', 'Hydrophobic finish', 'UV & chemical resistance'],
  },
  {
    icon: 'droplets',
    title: 'Exterior Wash & Decontamination',
    description:
      'A safe, swirl-free wash with iron removal and clay treatment that resets your paint before protection.',
    points: ['Two-bucket method', 'Iron & tar removal', 'Clay bar treatment'],
  },
  {
    icon: 'wrench',
    title: 'Paint Correction',
    description:
      'Machine polishing that removes swirls, scratches, and oxidation to reveal a deep, mirror-like finish.',
    points: ['1 & 2-stage polish', 'Swirl & scratch removal', 'Gloss enhancement'],
  },
  {
    icon: 'sun',
    title: 'Headlight Restoration',
    description:
      'Restore cloudy, yellowed headlights to crystal clarity for better looks and safer night driving.',
    points: ['Wet sand & polish', 'UV sealant', 'Crystal-clear result'],
  },
  {
    icon: 'car',
    title: 'Maintenance Plans',
    description:
      'Keep that just-detailed look year-round with scheduled wash, interior upkeep, and coating top-ups.',
    points: ['Monthly or biweekly', 'Priority booking', 'Discounted add-ons'],
  },
]

export const packages: Package[] = [
  {
    name: 'Refresh',
    price: '$149',
    unit: 'starting',
    tagline: 'A crisp reset for a well-kept daily driver.',
    features: [
      'Exterior hand wash & dry',
      'Wheels, tires & wheel wells',
      'Interior vacuum & wipe-down',
      'Windows in & out',
      'Spray wax & tire dressing',
    ],
    cta: 'Book Refresh',
  },
  {
    name: 'Signature',
    price: '$299',
    unit: 'starting',
    tagline: 'Our most popular full interior + exterior detail.',
    featured: true,
    features: [
      'Everything in Refresh',
      'Clay bar & iron decontamination',
      'Shampoo carpets & seats',
      'Leather clean & condition',
      'Steam cleaning & odor treatment',
      'Sealant & trim restoration',
    ],
    cta: 'Book Signature',
  },
  {
    name: 'Showroom',
    price: '$599',
    unit: 'starting',
    tagline: 'Paint correction and protection at its finest.',
    features: [
      'Everything in Signature',
      '1-stage machine polish',
      'Swirl & light scratch removal',
      'Ceramic coating (2-year)',
      'Engine bay cleaning',
      'Headlight restoration',
    ],
    cta: 'Book Showroom',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Book online',
    description: 'Tell us your vehicle, location, and the package you want. We confirm within a few hours.',
  },
  {
    step: '02',
    title: 'We come to you',
    description: 'Our mobile unit arrives fully equipped with water, power, and pro-grade products.',
  },
  {
    step: '03',
    title: 'Detail & inspect',
    description: 'A meticulous multi-stage detail, followed by a walk-around inspection with you.',
  },
  {
    step: '04',
    title: 'Drive in shine',
    description: 'Enjoy a protected, spotless car — plus easy maintenance tips to keep it that way.',
  },
]

export const testimonials: Testimonial[] = [
  {
    name: 'Marcus R.',
    role: 'Tesla Model 3',
    initials: 'MR',
    quote:
      'My car looked better than the day I bought it. The interior smelled brand new and the paint is glass-smooth. Amexi is the real deal.',
  },
  {
    name: 'Priya S.',
    role: 'BMW X5',
    initials: 'PS',
    quote:
      'They came to my office and had it done by the time I finished work. Insanely convenient and the results speak for themselves.',
  },
  {
    name: 'Devin L.',
    role: 'Ford F-150',
    initials: 'DL',
    quote:
      'Ceramic coating was worth every penny. Water beads right off and it still looks freshly detailed months later. Highly recommend.',
  },
]

export const stats = [
  { value: '500+', label: 'Cars detailed' },
  { value: '5.0', label: 'Average rating' },
  { value: '7+', label: 'Years experience' },
  { value: '100%', label: 'Mobile service' },
]

export const galleryItems = [
  { title: 'Full interior restoration', tag: 'Interior', span: 'lg:col-span-2 lg:row-span-2' },
  { title: 'Two-stage paint correction', tag: 'Paint', span: '' },
  { title: 'Ceramic coating gloss', tag: 'Protection', span: '' },
  { title: 'Engine bay detail', tag: 'Engine', span: '' },
  { title: 'Wheels & calipers', tag: 'Wheels', span: '' },
]
