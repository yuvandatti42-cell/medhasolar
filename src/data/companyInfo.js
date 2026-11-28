/**
 * Verified Company Information for MEDHA ENTERPRISES
 * Sourced directly from details.md and ui.md
 */
export const COMPANY_INFO = {
  name: 'Medha Enterprises',
  legalName: 'MEDHA ENTERPRISES',
  tagline: 'Sunny Roofs, Happy Proofs',
  location: {
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    country: 'India',
    pincode: '517501',
    addressLines: [
      'Door No. 19-3-1/B2/A6',
      '6th Cross, Postal Colony',
      'Tirupati - 517501',
      'Andhra Pradesh, India'
    ],
    fullAddress: 'Door No. 19-3-1/B2/A6, 6th Cross, Postal Colony, Tirupati - 517501, Andhra Pradesh, India',
    // Default coordinate embed for Postal Colony, Tirupati
    mapEmbedUrl: 'https://maps.google.com/maps?q=Postal+Colony+Tirupati+517501&t=&z=14&ie=UTF8&iwloc=&output=embed'
  },
  contact: {
    phoneDisplay: '86887 04236',
    phoneTel: 'tel:+918688704236',
    emailDisplay: 'medhaenterprisessolar@gmail.com',
    emailMailto: 'mailto:medhaenterprisessolar@gmail.com',
    // Configurable: keep false until WhatsApp enablement is verified
    isWhatsAppEnabled: false,
    whatsappNumber: '+918688704236'
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Solar Scheme', href: '#scheme' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ],
  services: [
    {
      id: 'residential',
      title: 'Residential Solar Systems',
      description: 'Reliable rooftop solar solutions tailored for individual houses and residential communities to slash power bills.',
      iconName: 'Home'
    },
    {
      id: 'commercial',
      title: 'Commercial Solar Systems',
      description: 'High-performance commercial solar power setups designed for business facilities, offices, and institutions.',
      iconName: 'Building2'
    },
    {
      id: 'street-lighting',
      title: 'Solar Street Lighting System',
      description: 'Durable, automated solar lighting installations for roads, campuses, parks, and outdoor premises.',
      iconName: 'SunMedium'
    },
    {
      id: 'solar-fencing',
      title: 'Solar Fencing',
      description: 'Safe, low-maintenance solar electric fencing systems to safeguard agricultural land and secure boundaries.',
      iconName: 'ShieldCheck'
    },
    {
      id: 'water-systems',
      title: 'Solar Water Systems',
      description: 'Efficient solar-powered water heating and pumping systems for domestic and agricultural applications.',
      iconName: 'Droplets'
    }
  ]
};

