export interface Room {
  id: string;
  name: string;
  category: 'Deluxe' | 'Premium' | 'Suites' | 'Family';
  tagline: string;
  description: string;
  size: string;
  occupancy: string;
  adultsMax: number;
  childrenMax: number;
  bed: string;
  view: string;
  pricePerNight: number;
  featured: boolean;
  image: string;
  secondaryImage: string;
  galleryImages: string[];
  amenities: string[];
}

export interface Experience {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  timing: string;
  image: string;
  accentText: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Rooms & Suites' | 'Dining' | 'Pool & Wellness' | 'Experiences' | 'Nature';
  caption: string;
  location: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'wide' | 'tall';
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  origin: string;
  stayDate: string;
  roomType: string;
}

export interface NearbyAttraction {
  name: string;
  distance: string;
  category: string;
  description: string;
  image: string;
}

export const ROOMS: Room[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'Deluxe',
    tagline: 'Refined comfort framed by warm limestone and botanical courtyard vistas',
    description: 'An intimate sanctuary designed for deep rest. Featuring custom oak woodwork, hand-plastered lime walls, soft flax linens, and a quiet balcony opening toward the aromatic gardens.',
    size: '42 m² / 450 sq ft',
    occupancy: '2 Guests',
    adultsMax: 2,
    childrenMax: 1,
    bed: 'King Bed with Italian Cotton Linen',
    view: 'Botanical Courtyard & Garden',
    pricePerNight: 480,
    featured: false,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: [
      'King Bed with Italian Percale Linens',
      'Walk-In Travertine Rain Shower',
      'Private Garden Balcony with Armchairs',
      'Artisanal Pour-Over Coffee & Herbal Tea Bar',
      'Acoustic Soundproofing & Blackout Shading'
    ]
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    category: 'Premium',
    tagline: 'Elevated coastal horizon views and golden sunlit private loggia',
    description: 'Generously proportioned with custom bronze accents, open-plan lounge seating, and an expansive terrace capturing the morning light over the Riviera coast.',
    size: '58 m² / 625 sq ft',
    occupancy: '2 Guests',
    adultsMax: 2,
    childrenMax: 1,
    bed: 'King Bed or Twin Beds',
    view: 'Coastline & Amber Horizon',
    pricePerNight: 650,
    featured: false,
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: [
      'Private Panoramic Sun Loggia',
      'Freestanding Deep Soaking Stone Tub',
      'Curated Vinyl Turntable & Acoustic Setup',
      'In-Suite Sommelier Bar & Botanicals',
      'Twice-Daily Dedicated Housekeeping'
    ]
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    category: 'Suites',
    tagline: 'Distinct living and resting quarters with personal marble fire hearth',
    description: 'An expansive retreat crafted for unhurried contemplation. Features a private drawing salon, working desk in hand-carved walnut, fireplace, and double marble vanity.',
    size: '85 m² / 915 sq ft',
    occupancy: '3 Guests',
    adultsMax: 3,
    childrenMax: 2,
    bed: 'King Bed with Cashmere Throw',
    view: 'Sea & Century-Old Olive Grove',
    pricePerNight: 950,
    featured: true,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: [
      'Separate Living Salon & Fireplace',
      'Marble Bath with Walk-In Dressing Room',
      'Bespoke Diptyque Bath Amenities',
      'Dedicated Butler Service & In-Suite Bar',
      'Priority Aura Dining & Spa Reservations'
    ]
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    category: 'Family',
    tagline: 'Interconnecting luxury spaces designed for multi-generational harmony',
    description: 'Thoughtfully designed with two private bedrooms, two en-suite bathrooms, an open dining area, and a secure courtyard terrace surrounded by lemon trees.',
    size: '120 m² / 1,290 sq ft',
    occupancy: '4-5 Guests',
    adultsMax: 4,
    childrenMax: 3,
    bed: '1 Master King Bed + 2 Twin Beds',
    view: 'Private Courtyard & Coast Glimpse',
    pricePerNight: 1250,
    featured: false,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: [
      'Two Independent Master Bedrooms & Baths',
      'Spacious Shared Living & Dining Area',
      'Private Citrus Garden Courtyard',
      'Children’s Artisanal Beach & Story Packs',
      'Complimentary Afternoon Tea for the Family'
    ]
  },
  {
    id: 'luxury-suite',
    name: 'Luxury Suite',
    category: 'Suites',
    tagline: 'The crowning penthouse with private heated infinity plunge pool',
    description: 'The pinnacle of SUNFLOWER hospitality. Offering unobstructed 270-degree Mediterranean horizon panoramas, a private travertine plunge pool, dedicated butler, and private rooftop dining pavilion.',
    size: '160 m² / 1,720 sq ft',
    occupancy: '3 Guests',
    adultsMax: 3,
    childrenMax: 2,
    bed: 'Grand Italian Linen Master King Bed',
    view: 'Unobstructed 270° Ocean Horizon',
    pricePerNight: 1650,
    featured: true,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: [
      'Private Heated Rooftop Plunge Pool',
      'Bespoke Diptyque Ambiance & Bath Amenities',
      'Complimentary Private Chauffeur Transfers',
      '24-Hour Dedicated Personal Butler',
      'Complimentary Sunset Sailing Voyage'
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'infinity-pool',
    title: 'The Travertine Pool',
    category: 'Aquatic Serenity',
    subtitle: 'Where calm waters meet the azure horizon',
    description: 'Carved from natural honed travertine, our 30-meter heated pool blends seamlessly with the surrounding landscape. Shaded by olive trees, daybeds provide private respites for quiet afternoons with refreshing botanical infusions.',
    timing: 'Sunrise to Twilight • 07:00 — 21:00',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=85',
    accentText: 'Zero-Edge Reflection'
  },
  {
    id: 'fine-dining',
    title: 'Aura Culinary Pavilion',
    category: 'Fine Dining & Wine',
    subtitle: 'Hyper-seasonal gastronomy celebrating coastal terroir',
    description: 'Under the guidance of Chef Antoine Laurent, our kitchen embraces ingredients harvested from our heirloom garden and trusted regional fishermen. An experience woven from quiet theatricality, subtle textures, and aged vintage pairings.',
    timing: 'Lunch 12:30 — 15:00 • Dinner 19:00 — 23:00',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
    accentText: 'Michelin-Caliber Artisanship'
  },
  {
    id: 'spa-wellness',
    title: 'Somatic Wellness Sanctuary',
    category: 'Spa & Restoration',
    subtitle: 'Rituals rooted in thermal heat, botanical clays, and silence',
    description: 'Step into an ethereal subterranean world designed for renewal. Thermal contrast baths, eucalyptus mist chambers, sound therapy rooms, and personalized biodynamic skin treatments designed to decelerate body and mind.',
    timing: 'Daily • 08:00 — 20:00',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=85',
    accentText: 'Thermal & Sound Immersion'
  },
  {
    id: 'relaxation',
    title: 'The Silent Solarium & Library',
    category: 'Mindful Solitude',
    subtitle: 'A sanctuary dedicated to stillness, art, and timeless pages',
    description: 'A curated collection of over 1,200 volumes spanning architecture, philosophy, and poetry. Bathed in soft dappled daylight with wool tapestries, acoustic quiet, and ceremonial Japanese tea service.',
    timing: '24 Hours Quiet Sanctuary',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1600&q=85',
    accentText: 'Curated 1,200 Volume Archive'
  },
  {
    id: 'special-experiences',
    title: 'Bespoke Coastal Expeditions',
    category: 'Signature Journeys',
    subtitle: 'Private wooden yacht voyages & hidden cove picnics',
    description: 'Board the hotel’s custom 46-foot mahogany cruiser for private dawn sails across crystal waters, secluded cliffside swimming, or twilight champagne picnics curated by our head sommelier.',
    timing: 'By Reservation • Dawn or Dusk Departure',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85',
    accentText: 'Private Wooden Yacht'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-arch-1',
    title: 'The Morning Sun Loggia',
    category: 'Architecture',
    caption: 'Honed travertine arches designed to capture the golden morning tide of sunlight.',
    location: 'Central Courtyard',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    aspect: 'wide'
  },
  {
    id: 'g-room-1',
    title: 'Honed Travertine Bath Suite',
    category: 'Rooms & Suites',
    caption: 'Freestanding monolith bath sculpted from Roman travertine, scented with wild rosemary.',
    location: 'The Solarium Penthouse',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=85',
    aspect: 'portrait'
  },
  {
    id: 'g-arch-2',
    title: 'Warm Bronze Courtyard',
    category: 'Architecture',
    caption: 'Textured sand plaster reflecting ambient twilight over our quiet central atrium.',
    location: 'North Loggia',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85',
    aspect: 'landscape'
  },
  {
    id: 'g-dining-1',
    title: 'The Aura Cellar & Tasting Salon',
    category: 'Dining',
    caption: 'Over 3,200 bottles of biodynamic and amphora-aged vintages preserved in cool stone vaulting.',
    location: 'Subterranean Vault',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=85',
    aspect: 'landscape'
  },
  {
    id: 'g-pool-1',
    title: 'Dusk at the Travertine Pool',
    category: 'Pool & Wellness',
    caption: 'A 30-meter mirror pool heated naturally, merging seamlessly with the sea horizon.',
    location: 'Cliffside Promenade',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
    aspect: 'wide'
  },
  {
    id: 'g-nature-1',
    title: 'Century-Old Olive Orchard',
    category: 'Nature',
    caption: 'Heirloom olive groves producing our estate-pressed cold extracted extra virgin oil.',
    location: 'Eastern Slope Estate',
    image: 'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1000&q=85',
    aspect: 'tall'
  },
  {
    id: 'g-dining-2',
    title: 'Aura Al Fresco Breakfast',
    category: 'Dining',
    caption: 'Wood-fired sourdough, hand-churned sea salt butter, and cold-pressed citrus from our garden.',
    location: 'The Terrace Salon',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1400&q=85',
    aspect: 'landscape'
  },
  {
    id: 'g-pool-2',
    title: 'Subterranean Thermal Mist Chamber',
    category: 'Pool & Wellness',
    caption: 'Contrast therapy rituals infused with eucalyptus, thermal clays, and Tibetan singing bowls.',
    location: 'Somatic Wellness Sanctuary',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85',
    aspect: 'portrait'
  },
  {
    id: 'g-room-2',
    title: 'The Amber Solarium Lounge',
    category: 'Rooms & Suites',
    caption: 'Floor-to-ceiling glass and unlacquered bronze frames welcoming amber sunset shadows.',
    location: 'Luxury Suite Penthouse',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1400&q=85',
    aspect: 'landscape'
  },
  {
    id: 'g-exp-1',
    title: 'Private Dawn Yacht Charter',
    category: 'Experiences',
    caption: 'Our custom 46-foot mahogany cruiser gliding through crystal morning waters.',
    location: 'Private Jetty & Archipelago',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85',
    aspect: 'wide'
  },
  {
    id: 'g-nature-2',
    title: 'Cala del Silenzio Bay',
    category: 'Nature',
    caption: 'Pristine secluded bay cradled by limestone cliffs and scented wild rosemary.',
    location: 'Protected Marine Reserve',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    aspect: 'tall'
  },
  {
    id: 'g-exp-2',
    title: 'The Silent Archives & Library',
    category: 'Experiences',
    caption: 'Over 1,200 curated volumes with private alcoves and ceremonial Japanese matcha service.',
    location: 'West Wing Salon',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1400&q=85',
    aspect: 'landscape'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: "Sunflower has mastered the rarest art in hospitality: making you feel completely alone in the world, yet endlessly held and attended to. The silence here is restorative beyond words.",
    author: "Elena Vance & Marc Dupont",
    origin: "Paris & Geneva",
    stayDate: "October 2025",
    roomType: "Luxury Suite"
  },
  {
    id: 't-2',
    quote: "The restraint in design, the natural textures of linen, stone, and lime plaster, paired with food that honors the soil — Sunflower isn't just a hotel, it's an elevated state of consciousness.",
    author: "Klaus & Astrid Lindemann",
    origin: "Copenhagen",
    stayDate: "September 2025",
    roomType: "Executive Suite"
  },
  {
    id: 't-3',
    quote: "Waking up to the morning sea fog clearing into warm amber sunshine across our terrace was one of the most sublime moments of our lives. We have already booked our return.",
    author: "Julian & Sarah Sterling",
    origin: "London & New York",
    stayDate: "August 2025",
    roomType: "Family Suite"
  }
];

export const NEARBY_ATTRACTIONS: NearbyAttraction[] = [
  {
    name: 'Cala del Silenzio',
    distance: '8 minutes private boat / 15 min walk',
    category: 'Secluded Bay',
    description: 'An untouched cove framed by limestone cliffs with calm turquoise waters and private sunning ledges.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'San Giovanni Olive Mill',
    distance: '12 minutes private transfer',
    category: 'Artisanal Heritage',
    description: '400-year-old cold-press olive estate offering private tastings of single-estate cold extracted oils.',
    image: 'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Montagna Antica Trail',
    distance: '5 minutes from main portal',
    category: 'Nature & Hiking',
    description: 'A pine and wild rosemary scented ridge trail delivering breath-taking 360° views across the archipelago.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
  }
];
