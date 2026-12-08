export interface NavLink {
  label: string
  href: string
}

export interface Service {
  icon: 'sparkles' | 'sparkle' | 'shield' | 'droplets' | 'wrench' | 'car' | 'wind' | 'gauge'
  title: string
  from: string
  duration: string
  description: string
  points: string[]
}

export interface PackagePrice {
  label: string
  price: string
}

export interface Package {
  name: string
  tagline: string
  from: string
  duration: string
  featured?: boolean
  prices: PackagePrice[]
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
  tagline: 'Premium car detailing',
  phone: '(512) 621-8816',
  phoneHref: 'tel:+15126218816',
  email: 'marco@amexidetailing.com',
  emailHref: 'mailto:marco@amexidetailing.com',
  serviceArea: 'Serving Austin, TX & surrounding areas',
  hours: 'By appointment',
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
    icon: 'droplets',
    title: 'Exterior Care',
    from: '$110',
    duration: '1 hr',
    description:
      'A safe, swirl-free exterior wash that restores gloss and lays down protection — in about an hour.',
    points: ['Exterior hand wash', 'Wheels, tires & wheel wells', 'Spray sealant & tire dressing'],
  },
  {
    icon: 'sparkles',
    title: 'Interior Care',
    from: '$169',
    duration: '2 hrs',
    description:
      'Deep-clean carpets, seats, leather, vents and crevices until the cabin feels factory-fresh.',
    points: ['Vacuum & steam clean', 'Carpet & upholstery shampoo', 'Leather clean & condition'],
  },
  {
    icon: 'car',
    title: 'Full Detail Packages',
    from: '$209',
    duration: '2 hrs',
    description:
      'Our most popular combo details pair a full interior clean with an exterior wash and protection.',
    points: ['Interior + exterior combo', 'Car Car & Extreme Care tiers', 'Up to 3 hours of work'],
  },
  {
    icon: 'wrench',
    title: 'Paint Correction',
    from: '$375',
    duration: '3.75 hrs',
    description:
      'Machine polishing that removes swirls, scratches and oxidation to reveal a deep, mirror-like finish.',
    points: ['Scratch & swirl removal', '1-step & 2-step polishing', 'Paint correction + wax combo'],
  },
  {
    icon: 'shield',
    title: 'Ceramic Coatings',
    from: '$175',
    duration: '1–10 hrs',
    description:
      'Durable, hydrophobic protection that locks in gloss and guards against UV, water spots and contaminants.',
    points: ['Paint, wheel & glass coating', 'Trim & leather protection', 'Full coating up to 10 hrs'],
  },
  {
    icon: 'wind',
    title: 'Odor & Biohazard',
    from: '$85',
    duration: '1–3 hrs',
    description:
      'Eliminate stubborn odors and safely clean biohazard messes so your cabin is fresh and healthy again.',
    points: ['Ozone treatment', 'Mold removal', 'Throw-up / biohazard cleanup'],
  },
  {
    icon: 'sparkle',
    title: 'Add-Ons & Extras',
    from: '$35',
    duration: '1–2.5 hrs',
    description:
      'Targeted extras that take your detail further — from pet hair and water spots to headlight clarity.',
    points: ['Pet hair & water spot removal', 'Headlight restoration', 'Wax / clay bar & ceramic spray'],
  },
  {
    icon: 'gauge',
    title: 'Maintenance',
    from: '$120',
    duration: '1.25 hrs',
    description:
      'Recurring exterior and interior maintenance that keeps your car looking freshly detailed year-round.',
    points: ['Exterior + interior upkeep', 'Scheduled recurring service', 'Keeps the just-detailed look'],
  },
]

export const packages: Package[] = [
  {
    name: 'Exterior Care Package',
    tagline: 'A fast exterior reset with protection.',
    from: '$110',
    duration: '1 hr',
    prices: [
      { label: 'Coupe / Sedan', price: '$110' },
      { label: 'Small SUV', price: '$120' },
      { label: 'Truck / Van', price: '$130' },
      { label: 'Sprinter Van', price: '$200' },
    ],
    cta: 'Book exterior',
  },
  {
    name: 'Interior Car Care Package',
    tagline: 'Deep interior clean, top to bottom.',
    from: '$169',
    duration: '2 hrs',
    prices: [
      { label: 'Coupe / Sedan', price: '$169' },
      { label: 'Small SUV', price: '$179' },
      { label: 'Truck / Van', price: '$189' },
    ],
    cta: 'Book interior',
  },
  {
    name: 'Car Car Package',
    tagline: 'Our most popular interior + exterior combo.',
    from: '$209',
    duration: '2 hrs',
    featured: true,
    prices: [
      { label: 'Coupe / Sedan', price: '$209' },
      { label: 'Small SUV', price: '$239' },
      { label: 'Large SUV', price: '$259' },
      { label: 'Sprinter Van', price: '$429' },
    ],
    cta: 'Book Car Car',
  },
  {
    name: 'Interior Extreme Care Package',
    tagline: 'The deepest interior restoration we offer.',
    from: '$209',
    duration: '2.5 hrs',
    prices: [
      { label: 'Coupe / Sedan', price: '$209' },
      { label: 'Small SUV', price: '$229' },
      { label: 'Large SUV', price: '$239' },
      { label: 'Truck / Van', price: '$239' },
    ],
    cta: 'Book interior extreme',
  },
  {
    name: 'Extreme Car Care Package',
    tagline: 'Maximum interior + exterior detail.',
    from: '$269',
    duration: '3 hrs',
    prices: [
      { label: 'Coupe / Sedan', price: '$269' },
      { label: 'Small SUV', price: '$299' },
      { label: 'Large SUV', price: '$359' },
      { label: 'Sprinter Van', price: '$600' },
    ],
    cta: 'Book extreme',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Book online',
    description: 'Tell us your vehicle and the package you want. We confirm within a few hours.',
  },
  {
    step: '02',
    title: 'Drop off or we come to you',
    description: 'Choose the convenient option, and we get your vehicle ready to shine.',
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
      'They had it done by the time I finished work. Insanely convenient and the results speak for themselves.',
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
  { value: '100%', label: 'Satisfaction first' },
]

export const galleryItems = [
  { src: '/gallery/exterior-1.jpg', title: 'Exterior wash & sealant', tag: 'Exterior', span: 'lg:col-span-2 lg:row-span-2' },
  { src: '/gallery/interior-1.jpg', title: 'Deep interior clean', tag: 'Interior', span: '' },
  { src: '/gallery/paint-2step-2.jpg', title: '2-step paint correction', tag: 'Paint', span: '' },
  { src: '/gallery/ceramic-1.jpg', title: 'Ceramic coating gloss', tag: 'Ceramic', span: '' },
  { src: '/gallery/full-detail-1.jpg', title: 'Full interior + exterior detail', tag: 'Full detail', span: '' },
  { src: '/gallery/interior-2.jpg', title: 'Leather cleaned & conditioned', tag: 'Interior', span: '' },
  { src: '/gallery/exterior-2.jpg', title: 'Wheels, tires & trim', tag: 'Wheels', span: '' },
  { src: '/gallery/extreme-detail-1.jpg', title: 'Showroom-ready finish', tag: 'Full detail', span: '' },
  { src: '/gallery/paint-1step-1.jpg', title: '1-step paint correction', tag: 'Paint', span: '' },
  { src: '/gallery/interior-extreme-1.jpg', title: 'Extreme interior restoration', tag: 'Interior', span: '' },
  { src: '/gallery/headlight-1.jpg', title: 'Headlight restoration', tag: 'Restoration', span: '' },
  { src: '/gallery/leather-coating-1.jpg', title: 'Leather coating', tag: 'Ceramic', span: '' },
  { src: '/gallery/full-detail-2.jpg', title: 'Cabin refresh', tag: 'Interior', span: '' },
  { src: '/gallery/maintenance-1.jpg', title: 'Maintenance detail', tag: 'Maintenance', span: '' },
  { src: '/gallery/extreme-detail-2.jpg', title: 'Deep clean & protect', tag: 'Protection', span: '' },
]
