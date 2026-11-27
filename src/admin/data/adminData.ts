export interface AdminReservation {
  id: string;
  bookingCode: string;
  guestName: string;
  email: string;
  phone: string;
  roomType: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalAmount: number;
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  status: 'Pending' | 'Confirmed' | 'Checked In' | 'Checked Out' | 'Cancelled';
  specialRequests?: string;
}

export interface AdminRoom {
  id: string;
  number: string;
  type: string;
  category: 'Deluxe' | 'Premium' | 'Suites' | 'Family';
  floor: string;
  capacity: number;
  pricePerNight: number;
  status: 'Available' | 'Occupied' | 'Maintenance' | 'Reserved';
  amenities: string[];
  description: string;
  image: string;
}

export interface AdminGuest {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  totalStays: number;
  totalSpent: number;
  lastVisit: string;
  status: 'VIP' | 'Regular' | 'First-time';
  preferences: string;
}

export interface AdminStaff {
  id: string;
  employeeId: string;
  name: string;
  role: string;
  department: 'Front Office' | 'Housekeeping' | 'Food & Beverage' | 'Spa & Wellness' | 'Management' | 'Maintenance';
  email: string;
  phone: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  shift: 'Morning' | 'Evening' | 'Night';
}

export interface AdminInquiry {
  id: string;
  date: string;
  guestName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'New' | 'In Progress' | 'Resolved';
  adminNotes?: string;
}

export interface AdminWebsiteContent {
  heroHeadline: string;
  heroSubtitle: string;
  aboutPhilosophy: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  instagramHandle: string;
  facebookHandle: string;
}

export const INITIAL_RESERVATIONS: AdminReservation[] = [
  {
    id: 'res-101',
    bookingCode: 'SUN-8921',
    guestName: 'Eleanor Vance',
    email: 'eleanor.vance@geneva-arts.ch',
    phone: '+41 22 819 2200',
    roomType: 'Luxury Suite Penthouse',
    roomNumber: 'PH-401',
    checkIn: '2026-12-10',
    checkOut: '2026-12-15',
    guestsCount: 2,
    totalAmount: 8250,
    paymentStatus: 'Paid',
    status: 'Confirmed',
    specialRequests: 'Chilled Krug champagne upon arrival, late check-out at 14:00 requested.'
  },
  {
    id: 'res-102',
    bookingCode: 'SUN-8922',
    guestName: 'Julian & Sarah Sterling',
    email: 'jsterling@sterlingholdings.co.uk',
    phone: '+44 20 7946 0912',
    roomType: 'Family Suite',
    roomNumber: 'VIL-202',
    checkIn: '2026-12-08',
    checkOut: '2026-12-14',
    guestsCount: 4,
    totalAmount: 7500,
    paymentStatus: 'Paid',
    status: 'Checked In',
    specialRequests: 'Child-friendly citrus orchard tour, daily allergy-safe breakfast.'
  },
  {
    id: 'res-103',
    bookingCode: 'SUN-8923',
    guestName: 'Klaus Lindemann',
    email: 'klaus@lindemann-arch.dk',
    phone: '+45 33 12 45 78',
    roomType: 'Executive Suite',
    roomNumber: 'SU-305',
    checkIn: '2026-12-12',
    checkOut: '2026-12-16',
    guestsCount: 2,
    totalAmount: 3800,
    paymentStatus: 'Paid',
    status: 'Confirmed',
    specialRequests: 'Quiet high floor, architectural book library access.'
  },
  {
    id: 'res-104',
    bookingCode: 'SUN-8924',
    guestName: 'Dr. Antoine Moreau',
    email: 'a.moreau@ch-paris.fr',
    phone: '+33 1 42 68 55 00',
    roomType: 'Deluxe Room',
    roomNumber: 'DLX-104',
    checkIn: '2026-12-05',
    checkOut: '2026-12-09',
    guestsCount: 1,
    totalAmount: 1920,
    paymentStatus: 'Paid',
    status: 'Checked Out',
    specialRequests: 'Dietary: gluten-free breakfast.'
  },
  {
    id: 'res-105',
    bookingCode: 'SUN-8925',
    guestName: 'Beatrice Rossi',
    email: 'b.rossi@milano-atelier.it',
    phone: '+39 02 8734 1190',
    roomType: 'Premium Room',
    roomNumber: 'PRM-208',
    checkIn: '2026-12-14',
    checkOut: '2026-12-18',
    guestsCount: 2,
    totalAmount: 2600,
    paymentStatus: 'Pending',
    status: 'Pending',
    specialRequests: 'Awaiting private helicopter charter coordination.'
  }
];

export const INITIAL_ROOMS: AdminRoom[] = [
  {
    id: 'room-1',
    number: 'DLX-101',
    type: 'Deluxe Room',
    category: 'Deluxe',
    floor: '1st Floor East',
    capacity: 2,
    pricePerNight: 480,
    status: 'Available',
    amenities: ['Garden Balcony', 'Walk-in Shower', 'Pour-over Bar'],
    description: 'Ground floor intimate sanctuary with direct courtyard garden access.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'room-2',
    number: 'PRM-208',
    type: 'Premium Room',
    category: 'Premium',
    floor: '2nd Floor West',
    capacity: 2,
    pricePerNight: 650,
    status: 'Reserved',
    amenities: ['Panoramic Loggia', 'Deep Soaking Tub', 'Turntable'],
    description: 'Elevated coastal horizon view with private teak sun loggia.',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'room-3',
    number: 'SU-305',
    type: 'Executive Suite',
    category: 'Suites',
    floor: '3rd Floor East',
    capacity: 3,
    pricePerNight: 950,
    status: 'Occupied',
    amenities: ['Drawing Salon', 'Fireplace', 'Butler Service'],
    description: 'Separate living salon and stone fire hearth overlooking the olive grove.',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'room-4',
    number: 'VIL-202',
    type: 'Family Suite',
    category: 'Family',
    floor: 'Garden Wing',
    capacity: 5,
    pricePerNight: 1250,
    status: 'Occupied',
    amenities: ['Two Master Suites', 'Dining Room', 'Lemon Courtyard'],
    description: 'Spacious two-bedroom private suite with dedicated courtyard pergola.',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'room-5',
    number: 'PH-401',
    type: 'Luxury Suite',
    category: 'Suites',
    floor: 'Rooftop Penthouse',
    capacity: 3,
    pricePerNight: 1650,
    status: 'Reserved',
    amenities: ['Private Plunge Pool', '270° Sea View', 'Dedicated Chauffeur'],
    description: 'Crown penthouse featuring a private travertine infinity pool.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'room-6',
    number: 'DLX-102',
    type: 'Deluxe Room',
    category: 'Deluxe',
    floor: '1st Floor West',
    capacity: 2,
    pricePerNight: 480,
    status: 'Maintenance',
    amenities: ['Garden Balcony', 'Rain Shower'],
    description: 'Undergoing routine seasonal travertine honing and lime wash refresh.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80'
  }
];

export const INITIAL_GUESTS: AdminGuest[] = [
  {
    id: 'g-1',
    name: 'Eleanor Vance',
    email: 'eleanor.vance@geneva-arts.ch',
    phone: '+41 22 819 2200',
    country: 'Switzerland',
    totalStays: 5,
    totalSpent: 34500,
    lastVisit: '2026-10-18',
    status: 'VIP',
    preferences: 'Prefers high floor suites, Diptyque Baies scents, non-alcoholic botanical bar.'
  },
  {
    id: 'g-2',
    name: 'Julian Sterling',
    email: 'jsterling@sterlingholdings.co.uk',
    phone: '+44 20 7946 0912',
    country: 'United Kingdom',
    totalStays: 3,
    totalSpent: 21800,
    lastVisit: '2026-08-20',
    status: 'VIP',
    preferences: 'Family suite bookings, requires early morning tennis or yacht charter.'
  },
  {
    id: 'g-3',
    name: 'Klaus Lindemann',
    email: 'klaus@lindemann-arch.dk',
    phone: '+45 33 12 45 78',
    country: 'Denmark',
    totalStays: 2,
    totalSpent: 7600,
    lastVisit: '2025-09-12',
    status: 'Regular',
    preferences: 'Architectural books, quiet garden view, single-origin espresso.'
  },
  {
    id: 'g-4',
    name: 'Beatrice Rossi',
    email: 'b.rossi@milano-atelier.it',
    phone: '+39 02 8734 1190',
    country: 'Italy',
    totalStays: 1,
    totalSpent: 2600,
    lastVisit: '2026-12-14',
    status: 'First-time',
    preferences: 'Celebrating wedding anniversary. Requested private candlelit dinner.'
  }
];

export const INITIAL_STAFF: AdminStaff[] = [
  {
    id: 'st-1',
    employeeId: 'EMP-001',
    name: 'Antoine Laurent',
    role: 'Executive Chef & Gastronomy Director',
    department: 'Food & Beverage',
    email: 'a.laurent@sunflowerhotel.luxury',
    phone: '+39 0184 928 101',
    status: 'Active',
    shift: 'Evening'
  },
  {
    id: 'st-2',
    employeeId: 'EMP-002',
    name: 'Claire Laurent',
    role: 'General Manager & Creative Director',
    department: 'Management',
    email: 'c.laurent@sunflowerhotel.luxury',
    phone: '+39 0184 928 102',
    status: 'Active',
    shift: 'Morning'
  },
  {
    id: 'st-3',
    employeeId: 'EMP-003',
    name: 'Marco Bellini',
    role: 'Head Concierge & Yacht Captain',
    department: 'Front Office',
    email: 'm.bellini@sunflowerhotel.luxury',
    phone: '+39 0184 928 103',
    status: 'Active',
    shift: 'Morning'
  },
  {
    id: 'st-4',
    employeeId: 'EMP-004',
    name: 'Camilla Lind',
    role: 'Wellness & Spa Atelier Director',
    department: 'Spa & Wellness',
    email: 'c.lind@sunflowerhotel.luxury',
    phone: '+39 0184 928 104',
    status: 'Active',
    shift: 'Morning'
  },
  {
    id: 'st-5',
    employeeId: 'EMP-005',
    name: 'Matteo Rinaldi',
    role: 'Head Sommelier & Cellar Master',
    department: 'Food & Beverage',
    email: 'm.rinaldi@sunflowerhotel.luxury',
    phone: '+39 0184 928 105',
    status: 'Active',
    shift: 'Evening'
  }
];

export const INITIAL_INQUIRIES: AdminInquiry[] = [
  {
    id: 'inq-1',
    date: '2026-11-26',
    guestName: 'Sophia Von Berg',
    email: 'sophia@vonberg-holding.at',
    phone: '+43 1 512 8840',
    subject: 'Full Buyout Inquiry for Private June 2027 Wedding',
    message: 'We are seeking an exclusive 3-night buyout of all 24 suites and the travertine garden for an intimate celebration.',
    status: 'New',
    adminNotes: 'High priority lead. Awaiting Claire Laurent calendar review.'
  },
  {
    id: 'inq-2',
    date: '2026-11-25',
    guestName: 'Marc Dupont',
    email: 'm.dupont@dupont-family.fr',
    phone: '+33 6 12 34 56 78',
    subject: 'Helicopter Transfer & Yacht Mooring',
    message: 'Can the concierge coordinate private helicopter landing at the nearby airfield and private tender transport to your jetty?',
    status: 'In Progress',
    adminNotes: 'Marco Bellini contacted local aviation transfer services.'
  },
  {
    id: 'inq-3',
    date: '2026-11-23',
    guestName: 'Taro Takahashi',
    email: 'takahashi@tokyo-design.jp',
    phone: '+81 3 5555 0192',
    subject: 'Architectural Photography Permission',
    message: 'Requesting permission to photograph the morning travertine loggia for a Japanese monograph on Mediterranean minimalism.',
    status: 'Resolved',
    adminNotes: 'Approved for non-commercial editorial use. Press kit dispatched.'
  }
];

export const INITIAL_CONTENT: AdminWebsiteContent = {
  heroHeadline: 'A Stay Beyond The Ordinary.',
  heroSubtitle: 'Discover a quieter kind of luxury. Handcrafted spaces, tactile materials, and golden sunlight along the serene southern coastline.',
  aboutPhilosophy: 'Founded on the belief that true luxury is not excess, but serenity. SUNFLOWER was conceived as an architectural dialogue between warm limestone walls, century-old olive groves, and the gentle ebb of the sea.',
  contactAddress: 'Via Costiera 144, Cala Serena, Riviera di Ponente, Italy',
  contactPhone: '+39 0184 928 001',
  contactEmail: 'stay@sunflowerhotel.luxury',
  instagramHandle: '@sunflower.hotel',
  facebookHandle: 'Sunflower Luxury Sanctuary'
};
