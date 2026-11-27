export interface MenuItem {
  id: string;
  name: string;
  category: 'Breakfast' | 'Starters' | 'Main Course' | 'Desserts' | 'Beverages';
  description: string;
  price: number;
  dietary?: string;
  featured?: boolean;
}

export interface SpaTreatment {
  id: string;
  title: string;
  category: 'Massage & Body' | 'Facial & Skin' | 'Hydro & Thermal' | 'Holistic Rituals';
  description: string;
  duration: string;
  price: number;
  featured?: boolean;
  image: string;
}

export interface CuratedExperience {
  id: string;
  title: string;
  category: 'Romantic Dining' | 'Family Experiences' | 'Nature Walks' | 'Special Celebrations' | 'Wellness Activities' | 'Private Relaxation';
  shortDescription: string;
  fullDescription: string;
  duration: string;
  price: number;
  included: string[];
  image: string;
  secondaryImage: string;
  location: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: 'b-1',
    name: 'Estate Hearth Sourdough & Honeycomb',
    category: 'Breakfast',
    description: 'Freshly baked ancient grain sourdough, whipped sea-salt farm butter, and raw thyme honeycomb harvested from our eastern slopes.',
    price: 24,
    dietary: 'Vegetarian'
  },
  {
    id: 'b-2',
    name: 'Poached Riviera Eggs with White Truffle',
    category: 'Breakfast',
    description: 'Farm-fresh organic eggs over steamed baby greens, shaved autumn white truffle, and brioche toast batons.',
    price: 36,
    dietary: 'Signature'
  },
  {
    id: 'b-3',
    name: 'Stone-Milled Chia & Coconut Parfait',
    category: 'Breakfast',
    description: 'Tahitian vanilla soaked chia seeds, fresh coastal figs, toasted marcona almonds, and pomegranate glaze.',
    price: 22,
    dietary: 'Vegan / Gluten-Free'
  },

  // Starters
  {
    id: 's-1',
    name: 'Cala Serena Sea Bream Carpaccio',
    category: 'Starters',
    description: 'Line-caught local bream, cold-pressed estate olive oil, finger lime pearls, smoked sea salt, and sea fennel.',
    price: 38,
    dietary: 'Raw / Gluten-Free',
    featured: true
  },
  {
    id: 's-2',
    name: 'Charred Heirloom Fig & Burrata Pugliese',
    category: 'Starters',
    description: 'Creamy handcrafted burrata, 12-year aged Modena balsamic, wild arugula flowers, and toasted pine kernel dust.',
    price: 32,
    dietary: 'Vegetarian'
  },
  {
    id: 's-3',
    name: 'San Giovanni Roasted Bone Marrow Tartare',
    category: 'Starters',
    description: 'Hand-cut Piedmontese beef tartare, herb brioche, shallot embers, and charred garden capers.',
    price: 34
  },

  // Main Course
  {
    id: 'm-1',
    name: 'Wild Turbot Cooked in Fig Leaves',
    category: 'Main Course',
    description: 'Mediterranean turbot wrapped in aromatic fig leaves, braised baby fennel, saffron shellfish bouillon, and samphire.',
    price: 68,
    dietary: 'Signature',
    featured: true
  },
  {
    id: 'm-2',
    name: 'Dry-Aged Chianina Beef Tenderloin',
    category: 'Main Course',
    description: 'Charcoal-grilled 45-day aged beef, smoked parsnip puree, roasted bone jus, and black winter chanterelles.',
    price: 74
  },
  {
    id: 'm-3',
    name: 'Artisanal Acquerello Risotto with Artichoke',
    category: 'Main Course',
    description: 'Aged Carnaroli rice, slow-roasted violet artichokes, lemon verbena essence, and 36-month aged Vacche Rosse parmesan.',
    price: 46,
    dietary: 'Vegetarian / Gluten-Free'
  },

  // Desserts
  {
    id: 'd-1',
    name: 'Sunflower Honeycomb & Rosemary Mille-Feuille',
    category: 'Desserts',
    description: 'Caramelized pastry crisp, whipped sheep ricotta cream, wild rosemary reduction, and honeycomb crunch.',
    price: 26,
    featured: true
  },
  {
    id: 'd-2',
    name: 'Amalfi Lemon Blossom Soufflé',
    category: 'Desserts',
    description: 'Warm light lemon soufflé served with cold-pressed olive oil gelato and candied bergamot rind.',
    price: 28
  },
  {
    id: 'd-3',
    name: 'Single-Origin Chuao Dark Chocolate Sphere',
    category: 'Desserts',
    description: '70% Venezuelan chocolate dome, hazelnut praline core, and hot sea-salted espresso pouring ganache.',
    price: 26
  },

  // Beverages
  {
    id: 'bev-1',
    name: 'Aura Botanical Dusk Elixir',
    category: 'Beverages',
    description: 'Distilled non-alcoholic herbs, cold-pressed bergamot, coastal tonic water, and charred rosemary sprig.',
    price: 18,
    dietary: 'Zero-Proof'
  },
  {
    id: 'bev-2',
    name: 'Riviera Sunset Spritz',
    category: 'Beverages',
    description: 'Artisanal aperitivo liqueur, vintage Italian prosecco, blood orange reduction, and olive leaf tincture.',
    price: 24,
    featured: true
  },
  {
    id: 'bev-3',
    name: 'Sommelier Selected Amphora Reserve (Glass)',
    category: 'Beverages',
    description: 'Rotating rare vintage aged in terracotta amphora from independent regional winemakers.',
    price: 32
  }
];

export const SPA_TREATMENTS: SpaTreatment[] = [
  {
    id: 'spa-1',
    title: 'Sunflower Somatic Stone & Oil Ritual',
    category: 'Massage & Body',
    description: 'Warm volcanic stones paired with cold-pressed botanical oil infused with chamomile and calendula. Decelerates neuromuscular tension through deep myofascial release.',
    duration: '90 Minutes',
    price: 260,
    featured: true,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'spa-2',
    title: 'Biodynamic Marine Collagen Facial',
    category: 'Facial & Skin',
    description: 'A deeply restorative micro-circulatory facial utilizing pure kelp essence, cryo-sculpting globes, and lymphatic draining massage to replenish vital cellular radiance.',
    duration: '75 Minutes',
    price: 220,
    featured: false,
    image: 'https://images.unsplash.com/photo-1512290900672-1f4133464539?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'spa-3',
    title: 'Subterranean Thermal Contrast Circuit',
    category: 'Hydro & Thermal',
    description: 'Guided sensory journey through eucalyptus steam chambers, cold hydro-plunge pools, and dry heated Roman pine saunas, followed by herbal infusion rehydration.',
    duration: '60 Minutes',
    price: 160,
    featured: false,
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'spa-4',
    title: 'Somatic Sound Bath & Shirodhara',
    category: 'Holistic Rituals',
    description: 'Warm herbal oil continuously poured over the third eye center while Tibetan singing bowls and gong acoustics balance the autonomic nervous system into profound tranquility.',
    duration: '90 Minutes',
    price: 280,
    featured: true,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=85'
  }
];

export const CURATED_EXPERIENCES: CuratedExperience[] = [
  {
    id: 'exp-romantic',
    title: 'Private Solarium Candlelit Dining',
    category: 'Romantic Dining',
    shortDescription: 'An intimate 6-course seaside dinner prepared live by your dedicated chef on a candlelit terrace.',
    fullDescription: 'Begin your evening as the sunset casts amber shadows over the water. A private tablescape dressed in Italian flax linen and candlelight awaits you on your secluded ocean terrace. Chef Antoine Laurent designs a tailored 6-course menu paired with cellar reserve vintages, accompanied by the gentle acoustic tide of the sea.',
    duration: '3.5 Hours • Evening Dusk',
    price: 490,
    included: [
      'Dedicated Private Chef & Sommelier Service',
      'Bespoke 6-Course Seasonal Tasting Menu',
      'Vintage Wine Cellar Pairings & Champagne',
      'Artisanal Floral Tablescape & Candlelight',
      'Private Acoustic Music Performance (Optional)'
    ],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80',
    location: 'Private Sea Loggia'
  },
  {
    id: 'exp-family',
    title: 'Citrus Orchard & Artisanal Pasta Atelier',
    category: 'Family Experiences',
    shortDescription: 'Gather seasonal citrus and knead handcrafted pasta together in our open-air courtyard kitchen.',
    fullDescription: 'A delightful experience for all generations. Walk through our century-old lemon and olive orchard with our estate gardener, harvesting fresh aromatic ingredients before stepping into our stone pavilion for a hands-on masterclass in traditional hand-rolled pasta, finished with a celebratory family luncheon.',
    duration: '3 Hours • Morning or Afternoon',
    price: 320,
    included: [
      'Guided Estate Orchard Harvest Tour',
      'Hands-on Pasta Masterclass with Pastry Chef',
      'Four-Course Family Courtyard Lunch',
      'Handcrafted Aprons & Recipe Keepsake Book',
      'Child-Friendly Botanical Cordial Tastings'
    ],
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1400&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    location: 'Estate Orchard & Hearth'
  },
  {
    id: 'exp-nature',
    title: 'Coastal Pine Ridge & Solitude Walk',
    category: 'Nature Walks',
    shortDescription: 'Guided dawn trek through maritime pines and secluded sea cliffs with botanist insight.',
    fullDescription: 'Ascend the gentle ridge trail scented with wild rosemary, thyme, and maritime pine needles. Our resident naturalist guides you to panoramic archipelago viewpoints and secret limestone coves inaccessible by road, concluding with a restorative herbal picnic overlooking the turquoise bay.',
    duration: '2.5 Hours • Dawn or Sunset',
    price: 180,
    included: [
      'Private Naturalist Guide & Walking Poles',
      'Botanical Wild Flora Field Monograph',
      'Artisanal Breakfast Picnic Hamper',
      'Fresh Cold-Pressed Juices & Herbal Teas',
      'Private Trail Transfer Return'
    ],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    location: 'Montagna Antica Trailhead'
  },
  {
    id: 'exp-celebration',
    title: 'Milestone Jubilee & Private Pavilion',
    category: 'Special Celebrations',
    shortDescription: 'Exclusive booking of our travertine olive pavilion for anniversaries, birthdays, and intimacies.',
    fullDescription: 'Whether honoring a milestone anniversary, intimate birthday, or celebratory vow renewal, our events atelier orchestrates every detail: custom menus, bespoke flower installations, vintage champagne cellars, and discreet five-star hospitality under the stars.',
    duration: 'Tailored Event Schedule',
    price: 1200,
    included: [
      'Exclusive Access to Travertine Garden Pavilion',
      'Personal Event Concierge & Stylist',
      'Multi-Tier Artisanal Celebration Cake',
      'Sommelier Wine Curation & Bar Service',
      'Live Acoustic Harp or Cello Quartet'
    ],
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    location: 'Travertine Olive Pavilion'
  },
  {
    id: 'exp-wellness',
    title: 'Dawn Pranayama & Sound Immersion',
    category: 'Wellness Activities',
    shortDescription: 'Awaken your breath on our cliffside wooden deck with Tibetan singing bowls and mindful movement.',
    fullDescription: 'Greet the rising Mediterranean sun with a serene session of gentle restorative yoga, breathwork (pranayama), and vibrational sound therapy led by our resident master practitioner on our cliffside cedar platform.',
    duration: '75 Minutes • Daily 07:30',
    price: 95,
    included: [
      'Private Master Yogi & Sound Healer',
      'Organic Cotton Mats, Bolsters & Eye Pillows',
      'Ceremonial Japanese Green Tea Post-Session',
      'Individualized Breathwork Guidance',
      'Access to Thermal Mist Chamber After'
    ],
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80',
    location: 'Cliffside Sunrise Deck'
  },
  {
    id: 'exp-relaxation',
    title: 'Private Yacht Twilight Voyage',
    category: 'Private Relaxation',
    shortDescription: 'Glide aboard our 46-foot mahogany cruiser into secluded coves with chilled champagne.',
    fullDescription: 'Board the SUNFLOWER private wooden cruiser at our jetty. Captain Marco navigates past ancient coastal watchtowers into turquoise waters for twilight swimming, followed by canapés and vintage champagne as the sun melts into the sea horizon.',
    duration: '3 Hours • Twilight 17:30 — 20:30',
    price: 850,
    included: [
      'Private 46ft Mahogany Cruiser & Skipper',
      'Vintage Champagne & Chef’s Canapés',
      'Towels, Snorkel Equipment & Cashmere Wraps',
      'Private Swimming Stops in Secluded Bays',
      'Direct Return to Hotel Jetty'
    ],
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    location: 'SUNFLOWER Private Pier'
  }
];
