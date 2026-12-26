export const DEPARTMENTS = [
  { id: 'cardiology', name: 'Cardiology', desc: 'Non-invasive echo, ECG, angiography, and preventive heart care.', specialists: 6 },
  { id: 'orthopedics', name: 'Orthopedics', desc: 'Joint replacement, sports injury rehab, and spine diagnostics.', specialists: 5 },
  { id: 'pediatrics', name: 'Pediatrics', desc: 'Newborn care, immunizations, and adolescent wellness clinics.', specialists: 4 },
  { id: 'general', name: 'General Medicine', desc: 'Chronic disease management, fever clinic, and annual physicals.', specialists: 8 },
];

export const DOCTORS = [
  {
    id: 'dr-anita',
    name: 'Dr. Anita Rao',
    specialty: 'Cardiology',
    qual: 'MD, DM (Cardiology) · MCI-48219',
    exp: '16 yrs',
    fee: 1200,
    rating: 4.9,
    teleconsult: true,
    languages: 'English, Hindi, Marathi',
    slots: ['09:30 AM', '11:00 AM', '02:30 PM', '05:00 PM'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&q=80',
  },
  {
    id: 'dr-vikram',
    name: 'Dr. Vikram Seth',
    specialty: 'Orthopedics',
    qual: 'MS (Ortho), Fellowship UK · MCI-39104',
    exp: '14 yrs',
    fee: 1000,
    rating: 4.8,
    teleconsult: false,
    languages: 'English, Hindi',
    slots: ['10:00 AM', '12:15 PM', '04:00 PM'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80',
  },
  {
    id: 'dr-neha',
    name: 'Dr. Neha Kapoor',
    specialty: 'Pediatrics',
    qual: 'MD (Pediatrics) · MCI-55012',
    exp: '11 yrs',
    fee: 800,
    rating: 4.9,
    teleconsult: true,
    languages: 'English, Hindi, Gujarati',
    slots: ['09:00 AM', '10:30 AM', '03:00 PM', '06:00 PM'],
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500&q=80',
  },
  {
    id: 'dr-sameer',
    name: 'Dr. Sameer Khan',
    specialty: 'General Medicine',
    qual: 'MD (Internal Medicine) · MCI-28491',
    exp: '12 yrs',
    fee: 700,
    rating: 4.7,
    teleconsult: true,
    languages: 'English, Hindi, Urdu',
    slots: ['08:30 AM', '11:30 AM', '04:30 PM', '07:00 PM'],
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&q=80',
  },
];

export const HEALTH_PACKAGES = [
  {
    id: 'essential',
    name: 'Essential Wellness',
    price: 1999,
    tests: '42 Tests',
    desc: 'Annual baseline screening for adults 20–40.',
    items: ['CBC & ESR Blood Count', 'Lipid Profile & Cholesterol', 'Fasting Glucose & HbA1c', 'Thyroid (TSH)', 'Doctor Consultation'],
  },
  {
    id: 'executive',
    name: 'Executive Full Body',
    price: 4499,
    tests: '78 Tests',
    featured: true,
    desc: 'Comprehensive preventive evaluation with cardiac screening.',
    items: ['All Essential Wellness tests', 'Liver & Kidney Function Panels', 'Vitamin D & B12 Assay', '12-Lead Resting ECG', 'Chest X-Ray & Physician Review'],
  },
  {
    id: 'cardiac',
    name: 'Senior Cardiac Care',
    price: 6999,
    tests: '92 Tests',
    desc: 'Deep cardiovascular & bone density assessment.',
    items: ['All Executive Full Body tests', '2D Echocardiogram', 'Treadmill Stress Test (TMT)', 'Bone Mineral Density Scan', 'Senior Cardiologist Consult'],
  },
];

export const INSURERS = ['Star Health', 'HDFC ERGO', 'ICICI Lombard', 'Niva Bupa', 'Care Health', 'Bajaj Allianz'];

export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
