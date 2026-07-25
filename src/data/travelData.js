export const DESTINATIONS = [
  {
    id: 'maldives-overwater',
    title: 'Maldives Private Lagoon Retreat',
    country: 'Maldives',
    region: 'South Asia',
    category: 'Tropical Islands',
    price: 3850,
    duration: '7 Days / 6 Nights',
    rating: 4.98,
    reviewsCount: 342,
    badge: 'Ultra Luxury',
    image: '/images/maldives.png',
    description: 'Experience pure bliss in an iconic overwater villa featuring private glass floor views, 24/7 personal butler, sunset reef catamaran tours, and underwater dining.',
    highlights: [
      'Private overwater pool bungalow with sunset views',
      'Daily spa treatment & private yoga instructor',
      'Guided night snorkeling with manta rays',
      'Seaplane transfers included'
    ],
    bestSeason: 'Nov - Apr',
    temp: '29°C / 84°F',
    included: ['5-Star Resort', 'All-Inclusive Dining', 'Seaplane Flight', 'Reef Excursions']
  },
  {
    id: 'swiss-alps-chalet',
    title: 'Zermatt Alpine & Glacier Escape',
    country: 'Switzerland',
    region: 'Europe',
    category: 'Alpine Escapes',
    price: 4200,
    duration: '6 Days / 5 Nights',
    rating: 4.95,
    reviewsCount: 218,
    badge: 'Top Winter Pick',
    image: '/images/swiss_alps.png',
    description: 'Soak in the majesty of Matterhorn views from your private ski-in/ski-out timber chalet with heated infinity jacuzzi, glacier helicopter flight, and alpine fondue dining.',
    highlights: [
      'Luxury timber chalet with fireplace & Matterhorn view',
      'VIP Glacier Express panoramic train experience',
      'Helicopter flight around the Matterhorn peak',
      'Unlimited gourmet alpine dining'
    ],
    bestSeason: 'Dec - Mar / Jun - Sep',
    temp: '-2°C / 28°F',
    included: ['Ski-in Chalet', 'VIP Rail Passes', 'Heli Tour', 'Thermal Spa Access']
  },
  {
    id: 'kyoto-zen-heritage',
    title: 'Kyoto Imperial & Bamboo Odyssey',
    country: 'Japan',
    region: 'East Asia',
    category: 'Cultural Heritage',
    price: 3400,
    duration: '8 Days / 7 Nights',
    rating: 4.97,
    reviewsCount: 410,
    badge: 'Cultural Highlight',
    image: '/images/kyoto.png',
    description: 'Immerse yourself in ancient Japan with private Ryokan hot spring retreats, tea ceremony with a Geiko master, Arashiyama private dawn access, and Kaiseki gastronomy.',
    highlights: [
      'Private Ryokan stay with private Onsen bath',
      'Exclusive tea ceremony in 400-year-old sanctuary',
      'Bullet train first-class pass (Kyoto to Tokyo)',
      'Michelin multi-course Kaiseki dinners'
    ],
    bestSeason: 'Mar - May / Oct - Nov',
    temp: '18°C / 64°F',
    included: ['Luxury Ryokan', 'Private Historian Guide', 'Bullet Train', 'Gourmet Dining']
  },
  {
    id: 'santorini-sunset-villa',
    title: 'Santorini Caldera Cliffside Haven',
    country: 'Greece',
    region: 'Europe',
    category: 'Tropical Islands',
    price: 3100,
    duration: '5 Days / 4 Nights',
    rating: 4.96,
    reviewsCount: 289,
    badge: 'Honeymoon Favorite',
    image: '/images/santorini.png',
    description: 'Perched high above the Aegean Sea, stay in a cave villa with cliffside plunge pool, enjoy private yacht wine tasting tours, and watch famous Oia sunsets.',
    highlights: [
      'Cave pool suite with panoramic sea vistas',
      'Private catamaran sunset cruise & volcanic bath',
      'Volcanic vineyard tour & sommelier tasting',
      'Helicopter airport transfer'
    ],
    bestSeason: 'May - Oct',
    temp: '26°C / 79°F',
    included: ['Cliffside Villa', 'Yacht Charter', 'Wine Tasting', 'Daily Breakfast']
  },
  {
    id: 'serengeti-safari-expedition',
    title: 'Serengeti Great Migration Safari',
    country: 'Tanzania',
    region: 'Africa',
    category: 'Safari & Wildlife',
    price: 4900,
    duration: '7 Days / 6 Nights',
    rating: 4.99,
    reviewsCount: 194,
    badge: 'Bucket List Expedition',
    image: '/images/serengeti.png',
    description: 'Track the Big Five in total luxury from high-canvas glamping suites. Includes dawn hot air balloon safaris over herds, expert wildlife trackers, and Maasai sundowners.',
    highlights: [
      'High-canvas luxury safari suite with open skies',
      'Sunrise hot air balloon ride with champagne breakfast',
      'Private 4x4 game drives with master zoologist',
      'Bush camp sundowner cocktails'
    ],
    bestSeason: 'Jun - Oct / Jan - Feb',
    temp: '27°C / 81°F',
    included: ['Luxury Safari Tents', 'Private 4x4 Drives', 'Hot Air Balloon', 'All Meals & Spirits']
  }
];

export const PACKAGES = [
  {
    id: 'pkg-1',
    name: 'Grand Horizon World Odyssey',
    duration: '14 Days / 13 Nights',
    destinationsCount: '3 Countries (Maldives + Dubai + Seychelles)',
    tag: 'Ultra Flagship Journey',
    price: 8900,
    rating: 5.0,
    image: '/images/maldives.png',
    perks: ['Private Jet Transfers', 'Underwater Suite Stay', 'Personal Concierge 24/7', 'Michelin Dining']
  },
  {
    id: 'pkg-2',
    name: 'Alpine & Mediterranean Dual Haven',
    duration: '10 Days / 9 Nights',
    destinationsCount: '2 Countries (Switzerland + Greece)',
    tag: 'Best Seller',
    price: 6400,
    rating: 4.96,
    image: '/images/swiss_alps.png',
    perks: ['Glacier Express First Class', 'Private Yacht Cruise', 'Luxury Villa Accommodations', 'Private Heli Flights']
  },
  {
    id: 'pkg-3',
    name: 'Serengeti & Zanzibar Spice Paradise',
    duration: '11 Days / 10 Nights',
    destinationsCount: 'Tanzania Wildlife & Beach',
    tag: 'Wildlife & Romance',
    price: 5800,
    rating: 4.98,
    image: '/images/serengeti.png',
    perks: ['Big Five Safari', 'Overwater Beach Bungalow', 'Hot Air Balloon Safari', 'All Inclusive Perks']
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Eleanor & Marcus Vance',
    role: 'Honeymooners',
    location: 'London, UK',
    trip: 'Maldives & Santorini Dual Escape',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    comment: 'Aura Expeditions crafted the most effortless, mind-blowing honeymoon we could have dreamed of. From the seaplane arrival to our butler awaiting us with chilled champagne, every detail was perfection!',
    rating: 5
  },
  {
    id: 2,
    name: 'Dr. Harrison Wells',
    role: 'Adventure Enthusiast',
    location: 'Zurich, Switzerland',
    trip: 'Serengeti Great Migration Expedition',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    comment: 'Floating over the Serengeti in a hot air balloon at sunrise while thousands of wildebeest migrated below is something I will never forget. Their private zoologist guide made the journey unforgettable.',
    rating: 5
  },
  {
    id: 3,
    name: 'Sophia Chen',
    role: 'Cultural Traveler',
    location: 'San Francisco, USA',
    trip: 'Kyoto Zen Heritage & Ryokan Sanctuary',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    comment: 'Having exclusive access to private gardens in Kyoto before public opening was a dream come true. The concierge team handles everything with unmatched grace and elegance.',
    rating: 5
  }
];

export const CLIMATE_GUIDE = [
  { region: 'Maldives', peakMonths: 'Nov - Apr', weather: 'Tropical Sunny 29°C', vibe: 'Turquoise Waters & Coral Reefs' },
  { region: 'Swiss Alps', peakMonths: 'Dec - Mar (Snow) / Jun - Sep (Hiking)', weather: 'Crisp Mountain Breeze -2°C to 22°C', vibe: 'Ski Slopes & Wildflower Trails' },
  { region: 'Kyoto, Japan', peakMonths: 'Mar - May (Sakura) / Oct - Nov (Autumn)', weather: 'Mild & Scenic 18°C', vibe: 'Cherry Blossom & Red Maple' },
  { region: 'Santorini', peakMonths: 'May - Oct', weather: 'Mediterranean Warmth 26°C', vibe: 'Sun-drenched Aegean Sunset' },
  { region: 'Serengeti', peakMonths: 'Jun - Oct (Migration)', weather: 'Savannah Sun 27°C', vibe: 'Wildlife Spectacle & Starlit Nights' }
];

export const METRICS = [
  { label: 'Curated Destinations', value: '65+' },
  { label: 'Travelers Escorted', value: '18,500+' },
  { label: 'Satisfaction Score', value: '99.7%' },
  { label: '24/7 Global Concierge', value: 'Included' }
];
