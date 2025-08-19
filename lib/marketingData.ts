// Centralized marketing data for fleet, services, and cities pages.
// In a real app these would come from a CMS or database layer.

export interface FleetVehicle {
  id: string;
  name: string;
  category: string; // e.g. "Sedan", "SUV"
  passengers: number;
  luggage: number;
  description: string;
  features: string[];
  image: string; // URL (placeholder for now)
  /** Indicative starting price (minor units e.g. cents) for marketing display */
  startingPrice?: number;
  /** Segment / luxury classification */
  luxuryLevel?: 'Executive' | 'Luxury' | 'Premium Van' | 'Business Van' | 'Minibus';
}

export const fleetVehicles: FleetVehicle[] = [
  {
    id: 'mb_s_klass',
    name: 'Mercedes-Benz S-Class',
    category: 'Sedan',
    passengers: 3,
    luggage: 2,
    description: 'Flagship executive sedan offering supreme comfort and refinement for business travel and VIP transfers.',
    features: ['Leather Interior', 'Wi‑Fi', 'Bottled Water', 'Climate Control'],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=60',
    startingPrice: 16000,
    luxuryLevel: 'Luxury'
  },
  {
    id: 'mb_e_klass',
    name: 'Mercedes-Benz E-Class',
    category: 'Sedan',
    passengers: 3,
    luggage: 2,
    description: 'Executive sedan balancing luxury and value ideal for airport and city transfers.',
    features: ['Leather Seats', 'USB Charging', 'Water'],
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=60',
    startingPrice: 11000,
    luxuryLevel: 'Executive'
  },
  {
    id: 'mb_v_class',
    name: 'Mercedes-Benz V-Class',
    category: 'Van',
    passengers: 6,
    luggage: 6,
    description: 'Premium MPV perfect for families, small groups, and roadshows with generous space.',
    features: ['Conference Seating', 'Wi‑Fi', 'Privacy Glass'],
    image: 'https://images.unsplash.com/photo-1600683323066-e9f607700b18?auto=format&fit=crop&w=1200&q=60',
    startingPrice: 19000,
    luxuryLevel: 'Business Van'
  },
  {
    id: 'lux_suv',
    name: 'Luxury SUV',
    category: 'SUV',
    passengers: 5,
    luggage: 4,
    description: 'High‑end SUV delivering elevated ride height, comfort, and all‑weather capability.',
    features: ['All Wheel Drive', 'Leather Interior', 'Wi‑Fi'],
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=60',
    startingPrice: 18000,
    luxuryLevel: 'Luxury'
  },
  {
    id: 'sprinter_executive',
    name: 'Mercedes Sprinter (Executive)',
    category: 'Minibus',
    passengers: 12,
    luggage: 12,
    description: 'Spacious executive minibus for events, delegations, and larger group movements.',
    features: ['High Roof', 'Ambient Lighting', 'Power Outlets'],
    image: 'https://images.unsplash.com/photo-1581089781785-603411fa81e5?auto=format&fit=crop&w=1200&q=60',
    startingPrice: 32000,
    luxuryLevel: 'Minibus'
  }
];

export interface ServiceOffering {
  key: string; // route key or marketing slug
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  cta?: string;
}

export const serviceOfferings: ServiceOffering[] = [
  {
    key: 'point-to-point',
    title: 'Point To Point',
    tagline: 'Direct, seamless transfers between any two addresses.',
    description: 'Reliable chauffeured journeys with upfront pricing, professional drivers, and real‑time monitoring.',
    benefits: ['Upfront Fixed Price', 'Professional Chauffeurs', 'Real‑Time Tracking']
  },
  {
    key: 'airport',
    title: 'Airport Transfers',
    tagline: 'Flight tracking, meet & greet, stress‑free arrival & departure.',
    description: 'Your chauffeur monitors flight status, includes complimentary waiting time, and assists with luggage for a refined airport experience.',
    benefits: ['Flight Monitoring', 'Meet & Greet', 'Included Wait Time']
  },
  {
    key: 'hourly',
    title: 'Hourly / As Directed',
    tagline: 'Chauffeur at your disposal – flexible itineraries & multi‑stop days.',
    description: 'Retain a dedicated vehicle and chauffeur who adapts to changing schedules for business roadshows or leisure days.',
    benefits: ['Flexible Routing', 'Dedicated Chauffeur', 'On‑Demand Adjustments']
  },
  {
    key: 'city-to-city',
    title: 'City to City',
    tagline: 'Comfortable intercity travel replacing short‑haul flights.',
    description: 'Productive, private, door‑to‑door journeys with premium vehicles and minimal transfers.',
    benefits: ['Door‑to‑Door', 'Privacy & Comfort', 'Work On The Move']
  },
  {
    key: 'events',
    title: 'Events & Roadshows',
    tagline: 'Coordinated logistics for delegations & high‑profile events.',
    description: 'Centralized control, route planning, and premium multi‑vehicle coordination for flawless execution.',
    benefits: ['Central Dispatch', 'Multi‑Vehicle Coordination', 'On‑Site Management']
  },
  {
    key: 'corporate',
    title: 'Corporate Programs',
    tagline: 'Policy‑aligned mobility with consolidated reporting.',
    description: 'Framework agreements, service‑level oversight, and consistent global standards elevate corporate travel programs.',
    benefits: ['Service Level Consistency', 'Spend Visibility', 'Global Coverage']
  },
  {
    key: 'weddings',
    title: 'Wedding Chauffeur',
    tagline: 'Elegant, punctual, picture‑perfect arrivals.',
    description: 'Premium wedding day transportation including bridal party coordination and schedule adherence.',
    benefits: ['Decor Options', 'Itinerary Coordination', 'Professional Presentation']
  },
  {
    key: 'concierge-tours',
    title: 'Concierge & Tours',
    tagline: 'Curated city experiences & bespoke itineraries.',
    description: 'Flexible journeys with knowledgeable chauffeurs for shopping, sightseeing, and bespoke leisure itineraries.',
    benefits: ['Multi-Stop Flexibility', 'Local Insights', 'Custom Duration']
  }
];

export interface CityInfo {
  slug: string;
  name: string;
  country: string;
  heroImage: string;
  description: string;
  highlights: string[];
  popularRoutes: { from: string; to: string; duration: string; estimatedPrice?: number }[];
  contact?: { phone?: string; email?: string };
  testimonials?: { author: string; text: string }[];
  /** Key landmarks or famous places (name + short blurb + representative image + indicative from-airport price if useful) */
  famousPlaces?: { name: string; blurb: string; image: string; estFromAirport?: number }[];
  /** Common intercity estimates (destination + duration + indicative price) */
  intercity?: { to: string; duration: string; estimatedPrice?: number }[];
}

export const servedCities: CityInfo[] = [
  {
    slug: 'madrid',
    name: 'Madrid',
    country: 'Spain',
    heroImage: 'https://images.unsplash.com/photo-1526404808489-b3e34ecc4c89?auto=format&fit=crop&w=1200&q=60',
    description: 'Premium chauffeured transport across Madrid, Barajas (MAD) airport, business districts and cultural venues.',
    highlights: ['Barajas Meet & Greet', 'Corporate Roadshows', 'Intercity to Valencia'],
    popularRoutes: [
      { from: 'MAD', to: 'Central Madrid', duration: '25–45m', estimatedPrice: 7000 },
      { from: 'Madrid', to: 'Toledo', duration: '1h 10m', estimatedPrice: 16000 },
      { from: 'Madrid', to: 'Valencia', duration: '3h 30m', estimatedPrice: 52000 }
    ],
    contact: { phone: '+34 91 123 45 67', email: 'madrid@aureltransfers.com' },
    testimonials: [
      { author: 'C. García', text: 'Servicio impecable desde el aeropuerto – muy puntual y profesional.' }
    ],
    famousPlaces: [
      { name: 'Museo del Prado', blurb: 'Colección icónica de arte europeo.', image: 'https://images.unsplash.com/photo-1598908314883-35c4b9b02566?auto=format&fit=crop&w=800&q=60', estFromAirport: 9000 },
      { name: 'Plaza Mayor', blurb: 'Histórica plaza porticada en el corazón de Madrid.', image: 'https://images.unsplash.com/photo-1562072540-ebb383r0f32b?auto=format&fit=crop&w=800&q=60' },
      { name: 'Palacio Real', blurb: 'Residencia oficial ceremonial de la monarquía.', image: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=800&q=60' }
    ],
    intercity: [
      { to: 'Barcelona', duration: '6h 15m', estimatedPrice: 95000 },
      { to: 'Sevilla', duration: '5h 30m', estimatedPrice: 88000 },
      { to: 'Bilbao', duration: '4h 45m', estimatedPrice: 76000 }
    ]
  },
  {
    slug: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    heroImage: 'https://images.unsplash.com/photo-1506089676908-3592f7389d4d?auto=format&fit=crop&w=1200&q=60',
    description: 'Chauffeur premium para eventos, transfers aeroportuarios (BCN) y rutas costeras por Cataluña.',
    highlights: ['Congresos Fira', 'Eventos de Lujo', 'Costa Brava Excursions'],
    popularRoutes: [
      { from: 'BCN', to: 'Barcelona Centre', duration: '30–50m', estimatedPrice: 7200 },
      { from: 'Barcelona', to: 'Sitges', duration: '45–60m', estimatedPrice: 18000 },
      { from: 'Barcelona', to: 'Costa Brava', duration: '1h 30m', estimatedPrice: 42000 }
    ],
    contact: { phone: '+34 93 234 56 78', email: 'barcelona@aureltransfers.com' },
    testimonials: [
      { author: 'L. Fernández', text: 'Coordinación perfecta durante el congreso – coches impecables.' }
    ],
    famousPlaces: [
      { name: 'Sagrada Família', blurb: 'Basílica icónica de Gaudí aún en construcción.', image: 'https://images.unsplash.com/photo-1511735643442-503bb3bd3486?auto=format&fit=crop&w=800&q=60', estFromAirport: 11000 },
      { name: 'Park Güell', blurb: 'Parque modernista con mosaicos coloridos.', image: 'https://images.unsplash.com/photo-1527137342181-dc6d7129f8d0?auto=format&fit=crop&w=800&q=60' },
      { name: 'Casa Batlló', blurb: 'Joya arquitectónica modernista en Passeig de Gràcia.', image: 'https://images.unsplash.com/photo-1506238325483-2f6b1be1917b?auto=format&fit=crop&w=800&q=60' }
    ],
    intercity: [
      { to: 'Valencia', duration: '3h 45m', estimatedPrice: 64000 },
      { to: 'Zaragoza', duration: '3h 15m', estimatedPrice: 54000 },
      { to: 'Andorra la Vella', duration: '3h 30m', estimatedPrice: 60000 }
    ]
  },
  {
    slug: 'valencia',
    name: 'Valencia',
    country: 'Spain',
    heroImage: 'https://images.unsplash.com/photo-1601134467661-3d775b999c8b?auto=format&fit=crop&w=1200&q=60',
    description: 'Puerta mediterránea con arquitectura futurista y patrimonio histórico.',
    highlights: ['Ciudad de las Artes', 'Puerto de Cruceros', 'Eventos Corporativos'],
    popularRoutes: [
      { from: 'VLC', to: 'Centro Valencia', duration: '20–35m', estimatedPrice: 6200 },
      { from: 'Valencia', to: 'Alicante', duration: '2h 10m', estimatedPrice: 36000 },
      { from: 'Valencia', to: 'Madrid', duration: '3h 30m', estimatedPrice: 52000 }
    ],
    contact: { phone: '+34 96 345 67 89', email: 'valencia@aureltransfers.com' },
    famousPlaces: [
      { name: 'Ciudad de las Artes y las Ciencias', blurb: 'Complejo cultural y arquitectónico futurista.', image: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=800&q=60' },
      { name: 'La Lonja', blurb: 'Edificio gótico patrimonio UNESCO.', image: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=800&q=60' }
    ],
    intercity: [
      { to: 'Barcelona', duration: '3h 45m', estimatedPrice: 64000 },
      { to: 'Alicante', duration: '2h 10m', estimatedPrice: 36000 }
    ]
  },
  {
    slug: 'sevilla',
    name: 'Sevilla',
    country: 'Spain',
    heroImage: 'https://images.unsplash.com/photo-1526403223203-138809408279?auto=format&fit=crop&w=1200&q=60',
    description: 'Capital andaluza con flamenco, historia y vibrante gastronomía.',
    highlights: ['Alcázar', 'Eventos Corporativos', 'Triana Cultural'],
    popularRoutes: [
      { from: 'SVQ', to: 'Centro Sevilla', duration: '25–35m', estimatedPrice: 6000 },
      { from: 'Sevilla', to: 'Córdoba', duration: '1h 30m', estimatedPrice: 30000 },
      { from: 'Sevilla', to: 'Granada', duration: '2h 45m', estimatedPrice: 54000 }
    ],
    contact: { phone: '+34 95 456 78 90', email: 'sevilla@aureltransfers.com' },
    famousPlaces: [
      { name: 'La Giralda', blurb: 'Torre campanario icónica de la catedral.', image: 'https://images.unsplash.com/photo-1517959105821-eaf2591984c7?auto=format&fit=crop&w=800&q=60' },
      { name: 'Plaza de España', blurb: 'Monumental plaza semicircular con azulejos.', image: 'https://images.unsplash.com/photo-1590077428593-a55bb08c3ad3?auto=format&fit=crop&w=800&q=60' }
    ],
    intercity: [
      { to: 'Madrid', duration: '5h 30m', estimatedPrice: 88000 },
      { to: 'Málaga', duration: '2h 30m', estimatedPrice: 42000 }
    ]
  }
];

export function getCity(slug: string) {
  return servedCities.find(c => c.slug === slug);
}

// Global testimonials (non city-specific) for homepage / generic marketing usage
export interface Testimonial {
  author: string;
  role?: string;
  company?: string;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    author: 'Laura K.',
    role: 'Executive Assistant',
    company: 'Investment Firm',
    text: 'Consistently punctual and proactive—Aurel has transformed how we coordinate executive roadshows.'
  },
  {
    author: 'Daniel M.',
    role: 'Frequent Traveler',
    text: 'Every airport pickup feels effortless. Real-time updates and immaculate vehicles.'
  },
  {
    author: 'Sophie R.',
    role: 'Events Manager',
    text: 'Flawless multi-vehicle logistics for our conference—communication was outstanding.'
  },
  {
    author: 'Oliver P.',
    role: 'Founder',
    text: 'I can work uninterrupted between cities. A professional, discreet experience every time.'
  }
];

// FAQ data for FAQ page (could later be CMS driven)
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const faqs: FAQItem[] = [
  {
    id: 'booking-window',
    question: 'How far in advance should I book?',
    answer: 'We recommend booking as early as possible for events or multi-day itineraries. For standard transfers, same-day availability is often possible depending on location.'
  },
  {
    id: 'waiting-time',
    question: 'Is waiting time included for airport pickups?',
    answer: 'Yes. Complimentary waiting time typically includes 60 minutes for international flights and 30 minutes for domestic arrivals after actual landing.'
  },
  {
    id: 'hourly-minimum',
    question: 'What is the minimum hourly booking?',
    answer: 'Minimum hourly engagements vary by city (generally 2–3 hours). The system will display the applicable minimum during booking.'
  },
  {
    id: 'vehicle-upgrades',
    question: 'Can I upgrade my vehicle after booking?',
    answer: 'Subject to availability you can request an upgrade via support or your booking dashboard when implemented.'
  },
  {
    id: 'cancellations',
    question: 'What is your cancellation policy?',
    answer: 'Policies vary by service type and lead time; full refunds usually apply when cancelled before the cutoff shown in confirmation emails.'
  }
];
