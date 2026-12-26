// VedaRoots Botanicals — D2C Ayurveda & Wellness Skincare Data

export const VEDA_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=1400&q=80',
  serum: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1000&q=80',
  bottle: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1000&q=80',
  cream: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1000&q=80',
  oil: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=1000&q=80',
  cleanser: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=1000&q=80',
  spa: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80',
  ritual: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1000&q=80',
};

export const VEDA_PRODUCTS = [
  {
    id: 'kumkumadi-elixir',
    name: 'Kumkumadi Radiance Night Oil',
    category: 'Serums',
    dosha: 'Vata',
    size: '30 ml',
    price: 2150,
    rating: 4.9,
    reviews: 412,
    tag: 'Bestseller',
    keyActives: 'Kashmiri Saffron · Manjistha · Sandalwood',
    image: VEDA_IMAGES.serum,
    desc: 'Slow-infused classical 21-herb saffron elixir that restores overnight luminosity and softens fine lines.',
  },
  {
    id: 'ashwagandha-serum',
    name: 'Bakuchiol & Ashwagandha Serum',
    category: 'Serums',
    dosha: 'Pitta',
    size: '30 ml',
    price: 1490,
    rating: 4.8,
    reviews: 286,
    tag: 'Clean Retinol',
    keyActives: '1% Plant Bakuchiol · Ashwagandha · Centella',
    image: VEDA_IMAGES.bottle,
    desc: 'Gentle botanical retinol alternative for firmer, calmer skin with zero redness or peeling.',
  },
  {
    id: 'neem-tulsi-cleanser',
    name: 'Neem & Tulsi Clarifying Cleanser',
    category: 'Face Care',
    dosha: 'Kapha',
    size: '150 ml',
    price: 790,
    rating: 4.7,
    reviews: 198,
    tag: 'Daily Ritual',
    keyActives: 'Organic Neem · Holy Basil · Aloe Vera',
    image: VEDA_IMAGES.cleanser,
    desc: 'Sulfate-free foaming gel that balances excess sebum and clears urban pollutants without stripping.',
  },
  {
    id: 'saffron-night-cream',
    name: 'Saffron & Almond Barrier Cream',
    category: 'Face Care',
    dosha: 'Vata',
    size: '50 g',
    price: 1650,
    rating: 4.9,
    reviews: 324,
    tag: 'Award Winner',
    keyActives: 'Sweet Almond · Saffron · Shea Butter',
    image: VEDA_IMAGES.cream,
    desc: 'Velvety ceramide-rich Ayurvedic moisturizer designed for dry, climate-stressed, or mature skin.',
  },
  {
    id: 'kannauj-rose-mist',
    name: 'Kannauj Steam-Distilled Rose Mist',
    category: 'Body & Mist',
    dosha: 'Pitta',
    size: '100 ml',
    price: 690,
    rating: 4.8,
    reviews: 540,
    tag: 'Pure Floral',
    keyActives: '100% Desi Damask Rose Hydrosol',
    image: VEDA_IMAGES.ritual,
    desc: 'Cooling copper-vessel steam distillation that tones pores, calms sensitivity, and refreshes instantly.',
  },
  {
    id: 'bhringraj-hair-oil',
    name: 'Bhringraj & Amla Root Elixir',
    category: 'Hair & Scalp',
    dosha: 'Kapha',
    size: '100 ml',
    price: 1150,
    rating: 4.9,
    reviews: 367,
    tag: 'Top Rated',
    keyActives: 'Bhringraj · Wild Amla · Black Sesame',
    image: VEDA_IMAGES.oil,
    desc: 'Cold-pressed scalp nourishment that strengthens follicles, curbs breakage, and cools tension.',
  },
  {
    id: 'triphala-glow-mask',
    name: 'Triphala & Vetiver Clay Mask',
    category: 'Face Care',
    dosha: 'Kapha',
    size: '75 g',
    price: 990,
    rating: 4.7,
    reviews: 152,
    tag: 'Weekly Detox',
    keyActives: 'Triphala · Multani Mitti · Vetiver Root',
    image: VEDA_IMAGES.cream,
    desc: 'Mineral-rich brightening masque that decongests pores and refines uneven skin texture.',
  },
  {
    id: 'sandalwood-body-oil',
    name: 'Mysore Sandalwood Body Oil',
    category: 'Body & Mist',
    dosha: 'Pitta',
    size: '200 ml',
    price: 1850,
    rating: 4.9,
    reviews: 204,
    tag: 'Limited Batch',
    keyActives: 'Sandalwood · Vetiver · Cold-Pressed Jojoba',
    image: VEDA_IMAGES.bottle,
    desc: 'Silky post-bath dry oil that locks in deep hydration with a grounding woody aroma.',
  },
];

export const CONCERNS = [
  { title: 'Dullness & Glow', desc: 'Saffron & Manjistha formulations', filter: 'Serums' },
  { title: 'Sensitive & Calm', desc: 'Rose & Centella hydrosols', filter: 'Body & Mist' },
  { title: 'Barrier & Dryness', desc: 'Rich almond & herbal creams', filter: 'Face Care' },
  { title: 'Scalp & Strength', desc: 'Bhringraj & Amla infusions', filter: 'Hair & Scalp' },
];

export const CLEAN_PILLARS = [
  '100% Vegetarian & Cruelty-Free',
  'Zero Parabens, Silicones & SLS',
  'Ayush Certified Classical Formulas',
  'Small-Batch Copper Vessel Distillation',
];

export const INGREDIENTS = [
  {
    name: 'Kashmiri Saffron',
    sanskrit: 'Kumkuma',
    origin: 'Pampore Valley, J&K',
    benefit: 'Rich in crocin antioxidants to visibly brighten pigmentation and boost overnight radiance.',
  },
  {
    name: 'Ashwagandha Root',
    sanskrit: 'Withania Somnifera',
    origin: 'Neemuch, Madhya Pradesh',
    benefit: 'Adaptogenic herb that reduces cortisol-triggered inflammation and strengthens skin resilience.',
  },
  {
    name: 'Damask Rose',
    sanskrit: 'Shatapatri',
    origin: 'Kannauj, Uttar Pradesh',
    benefit: 'Copper-distilled floral water that naturally balances skin pH and soothes heat redness.',
  },
  {
    name: 'Wild Bhringraj',
    sanskrit: 'Keshraj',
    origin: 'Wayanad, Kerala',
    benefit: 'Known as the "Ruler of Hair"—supports thicker roots, healthy scalp microcirculation, and shine.',
  },
  {
    name: 'Mysore Sandalwood',
    sanskrit: 'Chandana',
    origin: 'Karnataka (Ethical Estates)',
    benefit: 'Cooling botanical prized in Ayurveda for calming sensitive skin and imparting a refined calm.',
  },
  {
    name: 'Organic Neem Leaf',
    sanskrit: 'Nimba',
    origin: 'Kutch, Gujarat',
    benefit: 'Naturally purifying antibacterial leaf that clears congestion and balances oily T-zones.',
  },
];

export const DOSHA_QUESTIONS = [
  {
    q: 'How does your skin typically feel by mid-day?',
    options: [
      { label: 'Dry, tight, or flaky patches', dosha: 'Vata' },
      { label: 'Warm, flushed, or easily irritated', dosha: 'Pitta' },
      { label: 'Oily in T-zone with visible pores', dosha: 'Kapha' },
    ],
  },
  {
    q: 'How does your skin react to sudden weather changes?',
    options: [
      { label: 'Gets dull, rough, or dehydrated quickly', dosha: 'Vata' },
      { label: 'Breaks out in redness or heat bumps', dosha: 'Pitta' },
      { label: 'Feels heavy, congested, or sticky', dosha: 'Kapha' },
    ],
  },
  {
    q: 'What is your #1 skincare goal right now?',
    options: [
      { label: 'Deep nourishment & soft glow', dosha: 'Vata' },
      { label: 'Calming redness & even tone', dosha: 'Pitta' },
      { label: 'Clarifying pores & balanced oil', dosha: 'Kapha' },
    ],
  },
  {
    q: 'Which texture feels best on your skin?',
    options: [
      { label: 'Rich botanical oils & velvety creams', dosha: 'Vata' },
      { label: 'Cooling mists & lightweight serums', dosha: 'Pitta' },
      { label: 'Refreshing gels & purifying clay masks', dosha: 'Kapha' },
    ],
  },
];

export const DOSHA_PROFILES = {
  Vata: {
    title: 'Vata — Nourishing & Grounding Ritual',
    summary: 'Your skin thrives on lipid-rich oils, gentle warmth, and deep barrier hydration to counter dryness and fine lines.',
    recommendedIds: ['kumkumadi-elixir', 'saffron-night-cream'],
  },
  Pitta: {
    title: 'Pitta — Cooling & Soothing Ritual',
    summary: 'Your skin responds best to calming rose hydrosols, gentle plant retinol alternatives, and inflammation-reducing botanicals.',
    recommendedIds: ['kannauj-rose-mist', 'ashwagandha-serum'],
  },
  Kapha: {
    title: 'Kapha — Clarifying & Balancing Ritual',
    summary: 'Your skin flourishes with lightweight purifying cleansers, herbal clay detoxes, and non-comedogenic scalp care.',
    recommendedIds: ['neem-tulsi-cleanser', 'triphala-glow-mask'],
  },
};

export const VEDA_REVIEWS = [
  {
    name: 'Shruti Nair',
    city: 'Mumbai',
    product: 'Kumkumadi Radiance Night Oil',
    quote: 'Two drops at night replaced three different serums. My skin wakes up calmer, brighter, and genuinely glowing without any heaviness.',
  },
  {
    name: 'Aarav Joshi',
    city: 'Ahmedabad',
    product: 'Neem & Tulsi Cleanser',
    quote: 'Finally an Ayurvedic face wash that cleans properly after Ahmedabad dust and heat without leaving my skin tight.',
  },
  {
    name: 'Kavya Rao',
    city: 'Bengaluru',
    product: 'Bakuchiol & Ashwagandha Serum',
    quote: 'Retinol always irritated my cheeks. This gentle botanical blend smoothed my texture in 4 weeks with zero sensitivity.',
  },
];

export const FORMAT_INR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
