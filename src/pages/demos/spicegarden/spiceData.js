export const SPICE_MENU = [
  {
    id: 'sg-1',
    name: 'Butter Chicken Masala',
    category: 'Mains',
    price: 460,
    spice: 2,
    veg: false,
    gf: true,
    jain: false,
    bestseller: true,
    desc: 'Charcoal-grilled chicken thighs simmered in velvety smoked tomato, kasuri methi, and cultured butter.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80',
  },
  {
    id: 'sg-2',
    name: 'Paneer Tikka Angara',
    category: 'Starters',
    price: 340,
    spice: 2,
    veg: true,
    gf: true,
    jain: true,
    bestseller: true,
    desc: 'House-churned cottage cheese marinated in hung curd, Kashmiri chili, and roasted cumin over oak embers.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80',
  },
  {
    id: 'sg-3',
    name: 'Hyderabadi Dum Biryani',
    category: 'Mains',
    price: 420,
    spice: 3,
    veg: false,
    gf: true,
    jain: false,
    bestseller: true,
    desc: 'Aged basmati slow-sealed under saffron pastry with caramelized shallots, mint, and tender spiced meat.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80',
  },
  {
    id: 'sg-4',
    name: '24-Hour Dal Makhani',
    category: 'Mains',
    price: 320,
    spice: 1,
    veg: true,
    gf: true,
    jain: true,
    bestseller: false,
    desc: 'Black urad lentils simmered overnight over dying tandoor coals, finished with white butter and cream.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
  },
  {
    id: 'sg-5',
    name: 'Truffle Garlic Naan',
    category: 'Breads',
    price: 110,
    spice: 1,
    veg: true,
    gf: false,
    jain: false,
    bestseller: false,
    desc: 'Hand-stretched sourdough leavened flatbread blistered in clay oven and brushed with black truffle ghee.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
  },
  {
    id: 'sg-6',
    name: 'Saffron Pistachio Rasmalai',
    category: 'Desserts',
    price: 220,
    spice: 0,
    veg: true,
    gf: true,
    jain: true,
    bestseller: false,
    desc: 'Delicate poached milk dumplings steeped in Kashmiri saffron, green cardamom, and roasted pistachio.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80',
  },
];

export const TASTING_MENU = [
  { course: 'Course I', title: 'Smoked Amuse-Bouche', detail: 'Charred heirloom tomato consommé with mini masala papad' },
  { course: 'Course II', title: 'Tandoor Trio', detail: 'Paneer Tikka Angara, Saffron Malai Kebab, charred fig chutney' },
  { course: 'Course III', title: 'Grand Entrée', detail: 'Choice of Butter Chicken Masala or 24-Hour Dal Makhani with Truffle Naan' },
  { course: 'Course IV', title: 'Royal Finale', detail: 'Saffron Pistachio Rasmalai paired with rose cardamom chai' },
];

export const DINER_REVIEWS = [
  { name: 'Rhea Kapoor', source: 'Google · 5★', text: 'The 24-hour Dal Makhani alone is worth the drive across town. Warm candlelight and attentive service.' },
  { name: 'Arjun Mehta', source: 'Zomato Gold · 4.9★', text: 'Best Hyderabadi Dum Biryani outside Hyderabad. Loved the Jain and gluten-free clarity on the menu.' },
  { name: 'Elena Fernandez', source: 'TripAdvisor · 5★', text: 'Booked the Private Salon for our team dinner — flawless tasting menu pacing from start to finish.' },
];

export const LOCATIONS = [
  { id: 'bandra', name: 'Bandra West, Mumbai', address: '16th Road, Pali Hill, Mumbai 400050', hours: '12:00 PM – 11:30 PM', phone: '+91 22 4018 7700' },
  { id: 'indiranagar', name: 'Indiranagar, Bengaluru', address: '12th Main, HAL 2nd Stage, Bengaluru 560038', hours: '12:00 PM – 11:00 PM', phone: '+91 80 4912 3300' },
];

export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
