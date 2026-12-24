export const AURELIA_MODELS = [
  {
    id: 'gt-r-apex',
    slug: 'gt-r-apex',
    name: 'Aurelia GT-R Apex',
    series: '911 Heritage',
    bodyStyle: 'Hypercar',
    powertrain: 'Hybrid',
    tagline: 'Precision sculpted for the apex.',
    basePrice: 38000000,
    badge: 'Track Edition',
    year: 2026,
    heroImage: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&q=80',
    ],
    summary:
      'Engineered in our wind tunnel with active carbon aero and a twin-turbocharged V8 paired with an axial-flux electric motor for instant corner-exit thrust.',
    highlights: [
      { title: 'Active Aero Wing', detail: 'Generates 640 kg of downforce at 250 km/h with DRS low-drag mode.' },
      { title: 'Carbon Monocoque', detail: 'Featherweight 1,410 kg dry weight with 52,000 Nm/deg torsional rigidity.' },
      { title: 'Ceramic Track Brakes', detail: '420 mm front carbon-ceramic rotors fade-tested over 24 hours.' },
    ],
    specs: {
      engine: '4.0L Twin-Turbo V8 Hybrid',
      power: '1,020 PS',
      powerNum: 1020,
      torque: '980 Nm',
      zeroToHundred: '2.4 s',
      zeroNum: 2.4,
      topSpeed: '362 km/h',
      speedNum: 362,
      transmission: '8-Speed Dual-Clutch PDK',
      drivetrain: 'Rear-Biased AWD',
      weight: '1,410 kg',
      rangeOrEconomy: '8.4 km/L combined',
      length: '4,620 mm',
      width: '2,010 mm',
      height: '1,230 mm',
    },
    trims: [
      { id: 'base', name: 'Apex Standard', priceDelta: 0, power: '1,020 PS', zeroToHundred: '2.4 s', topSpeed: '362 km/h' },
      { id: 'weissach', name: 'Apex Corsa Package', priceDelta: 4200000, power: '1,055 PS', zeroToHundred: '2.2 s', topSpeed: '368 km/h' },
      { id: 'clubsport', name: 'Apex Clubsport', priceDelta: 6800000, power: '1,080 PS', zeroToHundred: '2.1 s', topSpeed: '372 km/h' },
    ],
  },
  {
    id: 'solara-ev',
    slug: 'solara-ev',
    name: 'Aurelia Solara EV',
    series: 'Electric GT',
    bodyStyle: 'Electric',
    powertrain: 'Electric',
    tagline: 'Silent force. Relentless range.',
    basePrice: 21000000,
    badge: '800V Architecture',
    year: 2026,
    heroImage: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&q=80',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&q=80',
    ],
    summary:
      'A grand touring electric coupe delivering 800V ultra-rapid charging (10–80% in 16 minutes) and repeatable launch performance with zero thermal fade.',
    highlights: [
      { title: '16-Min Fast Charge', detail: '350 kW peak DC charging restores 430 km of range on a coffee break.' },
      { title: 'Tri-Motor Torque Vectoring', detail: 'Independent rear wheel control adjusts power 1,000 times per second.' },
      { title: 'Acoustic Sanctuary', detail: 'Double-glazed laminated glass with active road-noise cancellation.' },
    ],
    specs: {
      engine: 'Tri-Motor Solid-State EV',
      power: '890 PS',
      powerNum: 890,
      torque: '1,120 Nm',
      zeroToHundred: '2.6 s',
      zeroNum: 2.6,
      topSpeed: '320 km/h',
      speedNum: 320,
      transmission: '2-Speed Rear Direct Drive',
      drivetrain: 'Torque-Vectoring AWD',
      weight: '2,040 kg',
      rangeOrEconomy: '640 km WLTP',
      length: '4,965 mm',
      width: '1,966 mm',
      height: '1,380 mm',
    },
    trims: [
      { id: 'base', name: 'Solara 4S', priceDelta: 0, power: '680 PS', zeroToHundred: '3.1 s', topSpeed: '290 km/h' },
      { id: 'gts', name: 'Solara GTS', priceDelta: 2600000, power: '790 PS', zeroToHundred: '2.8 s', topSpeed: '305 km/h' },
      { id: 'turbo', name: 'Solara Turbo GT', priceDelta: 4800000, power: '890 PS', zeroToHundred: '2.6 s', topSpeed: '320 km/h' },
    ],
  },
  {
    id: 'veloce-coupe',
    slug: 'veloce-coupe',
    name: 'Aurelia Veloce Coupe',
    series: 'Grand Tourer',
    bodyStyle: 'Sports',
    powertrain: 'Petrol',
    tagline: 'Pure naturally aspirated emotion.',
    basePrice: 29000000,
    badge: 'V10 Atmospheric',
    year: 2026,
    heroImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80',
    ],
    summary:
      'Built for drivers who cherish a 9,000 RPM redline, titanium exhaust crescendo, and razor-sharp hydraulic steering feedback.',
    highlights: [
      { title: '9,000 RPM Redline', detail: 'Hand-assembled 5.2L V10 signed by a single master technician.' },
      { title: 'Manual Option Available', detail: 'Choose between a crisp 6-speed gated manual or 7-speed DCT.' },
      { title: 'Rear-Axle Steering', detail: 'Agility on tight hairpins with supreme Autobahn stability.' },
    ],
    specs: {
      engine: '5.2L Naturally Aspirated V10',
      power: '780 PS',
      powerNum: 780,
      torque: '640 Nm',
      zeroToHundred: '2.8 s',
      zeroNum: 2.8,
      topSpeed: '340 km/h',
      speedNum: 340,
      transmission: '7-Speed Dual-Clutch / 6MT',
      drivetrain: 'Rear-Wheel Drive',
      weight: '1,480 kg',
      rangeOrEconomy: '7.1 km/L combined',
      length: '4,573 mm',
      width: '1,910 mm',
      height: '1,298 mm',
    },
    trims: [
      { id: 'base', name: 'Veloce Coupe', priceDelta: 0, power: '720 PS', zeroToHundred: '3.0 s', topSpeed: '330 km/h' },
      { id: 's', name: 'Veloce S', priceDelta: 3100000, power: '780 PS', zeroToHundred: '2.8 s', topSpeed: '340 km/h' },
      { id: 'spyder', name: 'Veloce Spyder', priceDelta: 3900000, power: '780 PS', zeroToHundred: '2.9 s', topSpeed: '336 km/h' },
    ],
  },
  {
    id: 'terra-x',
    slug: 'terra-x',
    name: 'Aurelia Terra X',
    series: 'Luxury SUV',
    bodyStyle: 'SUV',
    powertrain: 'Petrol',
    tagline: 'Commanding space. Sports-car soul.',
    basePrice: 18000000,
    badge: 'Flagship SUV',
    year: 2026,
    heroImage: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&q=80',
    ],
    summary:
      'Dual-chamber adaptive air suspension, full semi-aniline leather cabin, and twin-turbo V8 authority across mountain passes and expressways.',
    highlights: [
      { title: 'Active Roll Stabilization', detail: '48V electromechanical anti-roll bars keep the cabin level at pace.' },
      { title: '5-Seat Executive Lounge', detail: 'Massage, ventilation, and acoustic glass come standard.' },
      { title: 'Off-Road Adaptive Modes', detail: 'Raises ride height by 58 mm for unpaved alpine approaches.' },
    ],
    specs: {
      engine: '4.0L Twin-Turbo V8',
      power: '650 PS',
      powerNum: 650,
      torque: '850 Nm',
      zeroToHundred: '3.3 s',
      zeroNum: 3.3,
      topSpeed: '305 km/h',
      speedNum: 305,
      transmission: '8-Speed Tiptronic Auto',
      drivetrain: 'Active AWD',
      weight: '2,180 kg',
      rangeOrEconomy: '8.9 km/L combined',
      length: '4,930 mm',
      width: '1,995 mm',
      height: '1,656 mm',
    },
    trims: [
      { id: 'base', name: 'Terra X V8', priceDelta: 0, power: '580 PS', zeroToHundred: '3.8 s', topSpeed: '290 km/h' },
      { id: 'gts', name: 'Terra X GTS', priceDelta: 2200000, power: '650 PS', zeroToHundred: '3.3 s', topSpeed: '305 km/h' },
    ],
  },
  {
    id: 'volt-gt',
    slug: 'volt-gt',
    name: 'Aurelia Volt GT',
    series: 'Electric GT',
    bodyStyle: 'Electric',
    powertrain: 'Electric',
    tagline: 'Tomorrow’s daily performance icon.',
    basePrice: 16000000,
    badge: '620 km Range',
    year: 2026,
    heroImage: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&q=80',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80',
    ],
    summary:
      'Compact, agile, and effortlessly quiet — engineered for urban fluidity with supercar straight-line acceleration whenever the road opens.',
    highlights: [
      { title: '620 km Certified Range', detail: 'High-density lithium cell pack with predictive route pre-conditioning.' },
      { title: 'Curved OLED Cockpit', detail: '16.8-inch driver instrument arc paired with augmented HUD.' },
      { title: 'Plug & Charge Ready', detail: 'Automatic authentication at 12,000+ partner fast-charging hubs.' },
    ],
    specs: {
      engine: 'Dual-Motor Performance EV',
      power: '720 PS',
      powerNum: 720,
      torque: '890 Nm',
      zeroToHundred: '3.1 s',
      zeroNum: 3.1,
      topSpeed: '295 km/h',
      speedNum: 295,
      transmission: 'Single-Speed Direct Drive',
      drivetrain: 'Dual-Motor AWD',
      weight: '1,960 kg',
      rangeOrEconomy: '620 km WLTP',
      length: '4,784 mm',
      width: '1,938 mm',
      height: '1,402 mm',
    },
    trims: [
      { id: 'base', name: 'Volt GT', priceDelta: 0, power: '610 PS', zeroToHundred: '3.6 s', topSpeed: '275 km/h' },
      { id: 'perf', name: 'Volt GT Performance', priceDelta: 1900000, power: '720 PS', zeroToHundred: '3.1 s', topSpeed: '295 km/h' },
    ],
  },
  {
    id: 'atlas-rs',
    slug: 'atlas-rs',
    name: 'Aurelia Atlas RS',
    series: 'Luxury SUV',
    bodyStyle: 'SUV',
    powertrain: 'Hybrid',
    tagline: 'Hybrid efficiency meets track agility.',
    basePrice: 23000000,
    badge: 'E-Hybrid RS',
    year: 2026,
    heroImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&q=80',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&q=80',
    ],
    summary:
      'Drive up to 78 km in pure electric silence through the city, then unleash 710 PS of combined twin-turbo hybrid performance on the open highway.',
    highlights: [
      { title: '78 km EV Commute Mode', detail: 'Zero-emission daily driving with home AC wallbox included.' },
      { title: 'RS Sport Exhaust', detail: 'Selectable valved titanium exhaust acoustic profile.' },
      { title: 'Burmester 3D Surround', detail: '21-speaker 1,455W concert-grade cabin audio system.' },
    ],
    specs: {
      engine: '4.4L Twin-Turbo V8 E-Hybrid',
      power: '710 PS',
      powerNum: 710,
      torque: '930 Nm',
      zeroToHundred: '3.1 s',
      zeroNum: 3.1,
      topSpeed: '312 km/h',
      speedNum: 312,
      transmission: '8-Speed Hybrid Auto',
      drivetrain: 'Active Torque AWD',
      weight: '2,290 kg',
      rangeOrEconomy: '78 km EV + 14.2 km/L',
      length: '4,940 mm',
      width: '2,005 mm',
      height: '1,648 mm',
    },
    trims: [
      { id: 'base', name: 'Atlas E-Hybrid', priceDelta: 0, power: '620 PS', zeroToHundred: '3.5 s', topSpeed: '295 km/h' },
      { id: 'rs', name: 'Atlas RS', priceDelta: 2900000, power: '710 PS', zeroToHundred: '3.1 s', topSpeed: '312 km/h' },
    ],
  },
];

export const PAINT_OPTIONS = [
  { id: 'carrara-white', name: 'Carrara White', group: 'Standard', hex: '#F2F2EF', price: 0 },
  { id: 'jet-black', name: 'Jet Black', group: 'Standard', hex: '#141517', price: 0 },
  { id: 'gt-silver', name: 'GT Silver Metallic', group: 'Metallic', hex: '#9DA3AE', price: 320000 },
  { id: 'guards-red', name: 'Guards Vermilion', group: 'Metallic', hex: '#C8102E', price: 380000 },
  { id: 'gentian-blue', name: 'Gentian Blue Metallic', group: 'Metallic', hex: '#1D3E78', price: 380000 },
  { id: 'oak-green', name: 'Oak Green Neo (PTS)', group: 'Paint to Sample', hex: '#264234', price: 950000 },
  { id: 'champagne-gold', name: 'Aurelia Champagne (PTS)', group: 'Paint to Sample', hex: '#B89B5E', price: 1150000 },
];

export const WHEEL_OPTIONS = [
  { id: 'standard-20', name: '20"/21" Aurelia Forged Alloy', size: 'Standard', price: 0 },
  { id: 'rs-spyder', name: '21" RS Spyder Satin Dark Silver', size: 'Forged', price: 460000 },
  { id: 'carbon-blade', name: '21" Aeroblade Carbon-Composite', size: 'Lightweight (-8.2 kg)', price: 1280000 },
];

export const INTERIOR_OPTIONS = [
  { id: 'black-leather', name: 'Black Club Leather', swatch: '#1B1B1D', price: 0 },
  { id: 'cognac-club', name: 'Cognac Heritage Leather', swatch: '#8E4B2A', price: 420000 },
  { id: 'chalk-slate', name: 'Chalk / Slate Two-Tone', swatch: '#CFCBC2', price: 540000 },
  { id: 'race-tex', name: 'Race-Tex Alcantara & Carbon Trim', swatch: '#2E3136', price: 690000 },
];

export const PACKAGE_OPTIONS = [
  { id: 'sport-chrono', name: 'Sport Chrono & Track Telemetry', desc: 'Lap trigger, steering mode dial & launch control overlay.', price: 340000 },
  { id: 'ceramic-brakes', name: 'Aurelia Ceramic Composite Brakes', desc: 'Yellow calipers, 420 mm front rotors, -17 kg unsprung mass.', price: 920000 },
  { id: 'front-lift', name: 'Front Axle Hydraulic Lift System', desc: 'Raises nose by 40 mm with GPS memory for speed bumps.', price: 290000 },
  { id: 'burmester', name: 'Burmester® 3D High-End Surround', desc: '1,455W 21-speaker studio-grade acoustic calibration.', price: 560000 },
  { id: 'innodrive', name: 'InnoDrive Pilot & Night Vision', desc: 'Adaptive cruise, lane centering & thermal pedestrian detection.', price: 480000 },
];

export const SHOWROOMS = [
  {
    id: 'mumbai',
    city: 'Mumbai',
    name: 'Aurelia Centre Mumbai (Worli)',
    address: 'Dr. Annie Besant Road, Worli Sea Face, Mumbai 400018',
    phone: '+91 22 4890 2100',
    hours: 'Mon–Sun: 10:00 AM – 7:30 PM',
    services: ['New Vehicles', 'Track Delivery', 'Service Studio', 'EV Superhub'],
  },
  {
    id: 'delhi',
    city: 'Delhi NCR',
    name: 'Aurelia Centre Gurugram',
    address: 'Golf Course Extension Road, Sector 65, Gurugram 122018',
    phone: '+91 124 612 9400',
    hours: 'Mon–Sun: 10:00 AM – 8:00 PM',
    services: ['New Vehicles', 'Approved Pre-Owned', 'Exclusive Manufaktur Lounge'],
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    name: 'Aurelia Centre Indiranagar',
    address: '100 Feet Road, HAL 2nd Stage, Bengaluru 560038',
    phone: '+91 80 4512 7700',
    hours: 'Mon–Sat: 10:00 AM – 7:30 PM',
    services: ['New Vehicles', 'EV Superhub', 'Service Studio'],
  },
  {
    id: 'ahmedabad',
    city: 'Ahmedabad',
    name: 'Aurelia Studio SG Highway',
    address: 'Sarkhej–Gandhinagar Highway, Bodakdev, Ahmedabad 380054',
    phone: '+91 79 4018 5300',
    hours: 'Mon–Sat: 10:30 AM – 7:00 PM',
    services: ['New Vehicles', 'Paint-to-Sample Studio', 'Service Studio'],
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    name: 'Aurelia Centre Jubilee Hills',
    address: 'Road No. 36, Jubilee Hills, Hyderabad 500033',
    phone: '+91 40 6723 8900',
    hours: 'Mon–Sun: 10:00 AM – 7:30 PM',
    services: ['New Vehicles', 'Track Experience Desk', 'Approved Pre-Owned'],
  },
];

export const formatINR = (amount) => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
};

export const generateBuildCode = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'AU';
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
};
