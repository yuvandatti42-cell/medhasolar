/**
 * Verified Company Information for MEDHA ENTERPRISES
 * Sourced strictly from details.md and ui.md
 */
export const COMPANY_INFO = {
  name: 'Medha Enterprises',
  legalName: 'MEDHA ENTERPRISES',
  tagline: 'Sunny Roofs, Happy Proofs',
  location: {
    officeTitle: 'Tirupati District Head Office',
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    country: 'India',
    pincode: '517501',
    addressLines: [
      'DOOR NO-19-3-1/B2/A6, 7th Cross,',
      'Medha Enterprises, Postal Colony,',
      'Korramenugunta, Tirupati-517501,',
      'Andhra Pradesh'
    ],
    fullAddress: 'Tirupati District Head Office: DOOR NO-19-3-1/B2/A6, 7th Cross, Medha Enterprises, Postal Colony, Korramenugunta, Tirupati-517501, Andhra Pradesh.',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.6!2d79.439043!3d13.6262511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d4b0002862287%3A0x83fab27f40763ea4!2sMedha%20Enterprises!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    mapPlaceUrl: 'https://www.google.com/maps/search/?api=1&query=Medha+Enterprises%2C+7th+Cross%2C+Postal+Colony%2C+Korramenugunta%2C+Tirupati+517501%2C+Andhra+Pradesh',
    mapDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=13.6262511,79.439043'
  },
  contact: {
    phoneDisplay: '86887 04236',
    phoneTel: 'tel:+918688704236',
    emailDisplay: 'medhaenterprisessolar@gmail.com',
    emailMailto: 'mailto:medhaenterprisessolar@gmail.com',
    isWhatsAppEnabled: false,
    whatsappNumber: '+918688704236'
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Solar Scheme', href: '#scheme' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Gallery', href: '#/gallery', isPage: true },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ],
  brands: [
    { name: 'WAAREE', category: 'Solar Modules', tagline: 'High-Efficiency PV', logo: '/images/brands/waare.png' },
    { name: 'Tata Power Solar', category: 'Rooftop Systems', tagline: 'Clean Energy Leader', logo: '/images/brands/tata.png' },
    { name: 'Adani Solar', category: 'Tier-1 Panels', tagline: 'Advanced PV Tech', logo: '/images/brands/adani.png' },
    { name: 'RenewSys', category: 'Solar Modules', tagline: 'Quality Encapsulants', logo: '/images/brands/renew.png' },
    { name: 'PIXON', category: 'Solar Solutions', tagline: 'Reliable Generation', logo: '/images/brands/pix.png' },
    { name: 'Reliance New Energy', category: 'Green Power', tagline: 'Next-Gen Solar', logo: '/images/brands/rel.png' },
  ],
  services: [
    {
      id: 'residential',
      title: 'Residential Solar Systems',
      shortTitle: 'RESIDENTIAL',
      subtitle: 'ROOFTOP SOLAR',
      description: 'Backed by 100+ house installations — reliable rooftop solar solutions tailored for individual houses and residential communities to reduce monthly electricity bills.',
      highlights: ['On-grid & hybrid options', 'AP DISCOM net-metering guidance', 'PM Surya Ghar scheme assistance'],
      image: '/images/hero/solar-rooftop-hero.jpg',
      iconName: 'Home'
    },
    {
      id: 'commercial',
      title: 'Commercial Solar Systems',
      shortTitle: 'COMMERCIAL',
      subtitle: 'BUSINESS POWER',
      description: 'Proven across 10+ commercial installations — high-performance solar setups for banks, educational institutions, business establishments, and MW-scale plants.',
      highlights: ['Scalable daytime load offset', 'Site feasibility assessment', 'Clean energy for workplaces'],
      image: '/images/hero/solar-commercial-rooftop.jpg',
      iconName: 'Building2'
    },
    {
      id: 'street-lighting',
      title: 'Solar Street Lighting System',
      shortTitle: 'STREET LIGHTING',
      subtitle: 'OUTDOOR ILLUMINATION',
      description: 'Durable, automated solar-powered lighting installations for streets, residential layouts, campuses, parks, and outdoor areas.',
      highlights: ['Automatic dusk-to-dawn operation', 'Independent off-grid lighting', 'Low-maintenance outdoor build'],
      image: '/images/services/solar-applications.jpg',
      iconName: 'SunMedium'
    },
    {
      id: 'solar-fencing',
      title: 'Solar Fencing',
      shortTitle: 'SOLAR FENCING',
      subtitle: 'PERIMETER SECURITY',
      description: 'Safe, solar-powered perimeter fencing solutions designed to safeguard applicable properties and agricultural lands.',
      highlights: ['Solar-energized perimeter', 'Suitable for farms & plots', 'Day-and-night battery backup'],
      image: '/images/hero/scenic-solar-horizon.jpg',
      iconName: 'ShieldCheck'
    },
    {
      id: 'water-systems',
      title: 'Solar Water Systems',
      shortTitle: 'WATER SYSTEMS',
      subtitle: 'HEATING & PUMPING',
      description: 'Efficient solar-powered water heating and water-related solutions for domestic, residential, and agricultural applications.',
      highlights: ['Solar water heating & pumping', 'Reduced grid dependency', 'Built for daily utility needs'],
      image: '/images/hero/hero-bg.jpg',
      iconName: 'Droplets'
    }
  ],
  scheme: {
    badge: 'PM Surya Ghar: Muft Bijli Yojana',
    title: 'Government Rooftop Solar Subsidy Support',
    officialUrl: 'https://pmsuryaghar.gov.in/',
    subsidyHeadline: 'Up to ₹78,000*',
    summary: 'PM Surya Ghar: Muft Bijli Yojana is a central government initiative supporting residential rooftop solar adoption across India.',
    points: [
      {
        title: 'Scheme Overview',
        desc: 'Supports eligible residential electricity consumers installing grid-connected rooftop solar systems.'
      },
      {
        title: 'General Eligibility',
        desc: 'Applies to Indian households with a valid residential electricity connection and suitable roof space.'
      },
      {
        title: 'Rooftop Solar Benefits',
        desc: 'Helps households generate clean daytime electricity and lower recurring monthly power bills.'
      },
      {
        title: 'Application & Official Portal',
        desc: 'Applications and subsidy processing follow official central portal rules on pmsuryaghar.gov.in.'
      }
    ],
    disclaimer: '*Eligibility and subsidy amounts (including up to ₹78,000 mentioned in promotional literature) depend strictly on applicable government guidelines, capacity slab, and DISCOM technical feasibility. Medha Enterprises does not guarantee subsidy approval for every applicant.'
  },
  whyChooseUs: [
    {
      title: 'Multiple Solar Solutions',
      desc: 'From residential rooftops and commercial buildings to street lighting, solar fencing, and solar water systems.',
      iconName: 'Layers'
    },
    {
      title: 'Multiple Product Options',
      desc: 'Access solar modules and components from established names such as WAAREE, Tata Power Solar, Adani Solar, RenewSys, PIXON, and Reliance New Energy.',
      iconName: 'Cpu'
    },
    {
      title: 'Feasibility-First Guidance',
      desc: 'We evaluate your roof area, shading, and electricity usage pattern before recommending a practical system configuration.',
      iconName: 'Compass'
    },
    {
      title: 'Dedicated Local Support',
      desc: 'Based in Postal Colony, Tirupati with transparent communication for enquiries, documentation guidance, and service enquiries.',
      iconName: 'Headset'
    }
  ],
  faqs: [
    {
      question: 'What is a rooftop solar system?',
      answer: 'A rooftop solar system is a solar photovoltaic (PV) setup mounted on the roof of a home or commercial building that converts sunlight into electricity to power appliances and offset grid electricity usage.'
    },
    {
      question: 'How do solar panels work?',
      answer: 'Solar panels contain photovoltaic cells that absorb sunlight and produce direct current (DC) electricity. An inverter then converts this DC power into alternating current (AC) electricity used by your household or business.'
    },
    {
      question: 'What is the PM Surya Ghar scheme?',
      answer: 'PM Surya Ghar: Muft Bijli Yojana is a Government of India scheme aimed at encouraging residential rooftop solar installations through central financial assistance. Final eligibility and subsidy amounts depend on official guidelines at pmsuryaghar.gov.in.'
    },
    {
      question: 'Can solar panels reduce electricity bills?',
      answer: 'Yes. By generating electricity from sunlight during the day and connecting through applicable net-metering arrangements, solar panels can significantly reduce monthly grid electricity bills depending on system capacity, sunlight, and usage.'
    },
    {
      question: 'What solar solutions does Medha Enterprises provide?',
      answer: 'Medha Enterprises provides Residential Solar Systems, Commercial Solar Systems, Solar Street Lighting Systems, Solar Fencing, and Solar Water Systems in Tirupati and surrounding regions.'
    },
    {
      question: 'How can I enquire about installation?',
      answer: 'You can fill out the enquiry form in our Contact section, call us directly at 86887 04236, or email medhaenterprisessolar@gmail.com to request a consultation or site assessment.'
    }
  ]
};
