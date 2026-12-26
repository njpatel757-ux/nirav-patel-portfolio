// Kala Atelier Interiors — Luxury Interior Design & Architecture Data

export const KALA_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=80',
  livingWarm: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80',
  diningMinimal: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80',
  penthouse: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
  villaCourtyard: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=80',
  bedroomSuite: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=1200&q=80',
  chairDetail: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80',
  architecture: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
  lounge: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80',
  kitchen: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80',
};

export const PRESS_MENTIONS = [
  'Architectural Digest India',
  'ELLE DECOR',
  'GoodHomes Awards',
  'Design Milk',
  'Wallpaper*',
];

export const STUDIO_STATS = [
  { value: '14+', label: 'Years of Practice' },
  { value: '185+', label: 'Spaces Delivered' },
  { value: '2.4M', label: 'Sq Ft Designed' },
  { value: '22', label: 'Design Awards' },
];

export const KALA_PROJECTS = [
  {
    id: 'house-of-travertine',
    title: 'House of Travertine',
    category: 'Residences',
    city: 'Ahmedabad',
    area: '6,800 sq ft',
    year: '2026',
    style: 'Warm Minimalist · Indian Modern',
    image: KALA_IMAGES.livingWarm,
    summary: 'A sun-drenched Sindhu Bhavan villa sculpted in hand-honed Italian travertine, smoked Burma teak, and lime-plaster arches.',
    highlights: ['Double-height courtyard atrium', 'Custom fluted oak kitchen', 'Handwoven Kashmiri silk rugs'],
  },
  {
    id: 'skyline-penthouse-worli',
    title: 'Sea-View Sky Penthouse',
    category: 'Penthouses',
    city: 'Mumbai',
    area: '5,200 sq ft',
    year: '2026',
    style: 'Quiet Luxury · Contemporary',
    image: KALA_IMAGES.penthouse,
    summary: 'A panoramic duplex overlooking the Arabian Sea combining acoustic bronze screens, sculptural lighting, and monolithic marble.',
    highlights: ['Automated circadian lighting', 'Private wine & art gallery', 'Cantilevered brass staircase'],
  },
  {
    id: 'aravalli-retreat-suite',
    title: 'Aravalli Courtyard Retreat',
    category: 'Hospitality',
    city: 'Udaipur',
    area: '14,500 sq ft',
    year: '2025',
    style: 'Heritage Contemporary',
    image: KALA_IMAGES.villaCourtyard,
    summary: 'An 18-key boutique resort weaving lime-washed Mewar stonework with contemporary linen upholstery and plunge pools.',
    highlights: ['Local sandstone colonnades', 'Bespoke terracotta jaalis', 'Zero-plastic artisanal finishes'],
  },
  {
    id: 'lavelle-design-studio',
    title: 'Atelier Verve Flagship',
    category: 'Studios',
    city: 'Bengaluru',
    area: '4,100 sq ft',
    year: '2025',
    style: 'Gallery Brutalist · Soft Wood',
    image: KALA_IMAGES.diningMinimal,
    summary: 'A serene showroom and executive studio designed as a living gallery with monolithic walnut tables and diffused skylighting.',
    highlights: ['Modular acoustic meeting pods', 'Curated material library wall', 'Gallery-grade track lighting'],
  },
  {
    id: 'bopal-linen-residence',
    title: 'The Linen Courtyard',
    category: 'Residences',
    city: 'Ahmedabad',
    area: '4,400 sq ft',
    year: '2026',
    style: 'Japandi · Organic Warmth',
    image: KALA_IMAGES.bedroomSuite,
    summary: 'Soft tactile harmony of raw Belgian linen, pale ash wood, and hand-troweled microcement crafted for a young family.',
    highlights: ['Minimal concealed storage walls', 'Spa-inspired travertine master bath', 'Biophilic indoor planter wells'],
  },
  {
    id: 'assagao-culinary-villa',
    title: 'Casa Solis',
    category: 'Hospitality',
    city: 'Goa',
    area: '7,600 sq ft',
    year: '2025',
    style: 'Tropical Modernism',
    image: KALA_IMAGES.kitchen,
    summary: 'Indoor-outdoor entertaining villa built around a 22-foot monolithic terrazzo island, cane screens, and lush monsoon courtyards.',
    highlights: ['Open-air dining verandah', 'Custom cane & teak furniture', 'Natural laterite boundary walls'],
  },
];

export const KALA_SERVICES = [
  {
    id: 'concept-design',
    name: 'Architectural & Interior Design',
    tier: 'Design Only',
    rate: '₹280 – ₹420 / sq ft',
    timeline: '8–12 Weeks',
    idealFor: 'Clients with an existing contractor or site team',
    features: [
      'Spatial planning, zoning & Vastu-aligned layouts',
      'Photorealistic 3D renders & lighting simulations',
      'Complete Good-for-Construction (GFC) drawing set',
      'Material, veneer, stone & fabric moodboard curation',
      '6 scheduled site supervision visits included',
    ],
  },
  {
    id: 'turnkey-luxury',
    name: 'Full Turnkey Execution',
    tier: 'Most Chosen',
    rate: '₹2,600 – ₹4,200 / sq ft',
    timeline: '20–32 Weeks',
    idealFor: 'Seamless single-point design, build & handover',
    features: [
      'End-to-end civil, MEP, HVAC & smart home automation',
      'In-house factory modular kitchen & bespoke millwork',
      'Dedicated site architect with weekly photo logs',
      'Custom furniture fabrication & art procurement',
      '10-year structural & workmanship warranty',
    ],
  },
  {
    id: 'bespoke-styling',
    name: 'Furniture & Art Curation',
    tier: 'Signature Styling',
    rate: '₹1,100 – ₹1,800 / sq ft',
    timeline: '6–10 Weeks',
    idealFor: 'Finished residences seeking museum-grade styling',
    features: [
      'Custom sculptural sofas, rugs & brass luminaires',
      'Original Indian contemporary art & sculpture sourcing',
      'Bespoke linen drapery & acoustic soft furnishings',
      'Tableware, ceramics & biophilic indoor styling',
      'White-glove installation & editorial photography',
    ],
  },
];

export const PROCESS_PHASES = [
  { num: 'I', title: 'Discovery & Brief', desc: 'In-depth conversation on lifestyle, light, rituals, budget, and architectural character.' },
  { num: 'II', title: 'Spatial Concept', desc: 'Floor plans, tactile material boards, volumetric studies, and photorealistic 3D visuals.' },
  { num: 'III', title: 'Craft & Build', desc: 'Master carpenters, stonemasons, and site architects executing millimeter-accurate drawings.' },
  { num: 'IV', title: 'Styling & Handover', desc: 'Art placement, bespoke furniture installation, circadian lighting tuning, and key handover.' },
];

export const MATERIALS_LIBRARY = [
  { name: 'Italian Travertine', origin: 'Tivoli · Honed Vein-Cut' },
  { name: 'Burma Teak', origin: 'FSC Certified · Smoked Finish' },
  { name: 'Lime Plaster', origin: 'Hand-Troweled · Zero VOC' },
  { name: 'Unlacquered Brass', origin: 'Custom Patina Hardware' },
];

export const KALA_TESTIMONIALS = [
  {
    name: 'Ananya & Vikram Desai',
    project: 'House of Travertine · Ahmedabad',
    quote: 'Kala Atelier listened to how our family actually lives. Every morning light hits the travertine wall differently—it feels calm, timeless, and unmistakably ours.',
  },
  {
    name: 'Rohan Malhotra',
    project: 'Sea-View Sky Penthouse · Mumbai',
    quote: 'Their turnkey execution removed every bit of stress. From bespoke bronze screens to museum-grade lighting, handover happened 5 days ahead of schedule.',
  },
];

export const FORMAT_INR = (val) => '₹' + Math.round(val).toLocaleString('en-IN');
