// GlobalPath Overseas — Study Abroad & Immigration Consultancy Data

export const GP_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1400&q=80',
  campus: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1400&q=80',
  canada: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1200&q=80',
  uk: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&q=80',
  australia: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1200&q=80',
  usa: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=1200&q=80',
  germany: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200&q=80',
  ireland: 'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=1200&q=80',
  counseling: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80',
  coaching: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80',
};

export const GP_STATS = [
  { value: '12,400+', label: 'Visas Approved' },
  { value: '98.4%', label: 'Visa Success Rate' },
  { value: '350+', label: 'Partner Universities' },
  { value: '₹42 Cr+', label: 'Scholarships Secured' },
];

export const DESTINATIONS = [
  {
    id: 'canada',
    country: 'Canada',
    category: 'Study & PR',
    tag: 'Top PR Pathway',
    image: GP_IMAGES.canada,
    tuitionRange: '₹12L – ₹22L / yr',
    avgCostInr: 1650000,
    intakes: 'Jan · May · Sep',
    pswVisa: 'Up to 3 Years PGWP',
    minIelts: 6.5,
    universities: ['University of Toronto', 'UBC', 'Seneca Polytechnic', 'Waterloo'],
    highlights: 'Express Entry PR pathways, SDS-style streamlined documentation, and 24 hrs/week part-time work rights.',
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    category: 'Study',
    tag: '1-Year Masters',
    image: GP_IMAGES.uk,
    tuitionRange: '₹14L – ₹26L / yr',
    avgCostInr: 1950000,
    intakes: 'Jan · Sep',
    pswVisa: '2 Years Graduate Route',
    minIelts: 6.0,
    universities: ['University of Manchester', 'Edinburgh', 'Bristol', 'Coventry'],
    highlights: 'Save a full year of tuition & living with intensive 1-year MSc/MBA degrees and generous Commonwealth scholarships.',
  },
  {
    id: 'australia',
    country: 'Australia',
    category: 'Study & PR',
    tag: 'High Starting Pay',
    image: GP_IMAGES.australia,
    tuitionRange: '₹15L – ₹25L / yr',
    avgCostInr: 1900000,
    intakes: 'Feb · Jul · Nov',
    pswVisa: '2–4 Years Subclass 485',
    minIelts: 6.5,
    universities: ['Monash University', 'Deakin', 'RMIT', 'University of Queensland'],
    highlights: 'Group of Eight global rankings, regional campus PR points, and strong engineering, IT, and healthcare demand.',
  },
  {
    id: 'usa',
    country: 'United States',
    category: 'Study',
    tag: 'STEM OPT Leader',
    image: GP_IMAGES.usa,
    tuitionRange: '₹18L – ₹38L / yr',
    avgCostInr: 2600000,
    intakes: 'Jan · Aug',
    pswVisa: 'Up to 3 Years STEM OPT',
    minIelts: 6.5,
    universities: ['ASU', 'Northeastern', 'UT Dallas', 'Purdue'],
    highlights: 'Unmatched AI, tech & research ecosystem, flexible curriculum, and graduate assistantship funding options.',
  },
  {
    id: 'germany',
    country: 'Germany',
    category: 'Study & PR',
    tag: 'Low / Zero Tuition',
    image: GP_IMAGES.germany,
    tuitionRange: '₹0 – ₹4L / yr (Public)',
    avgCostInr: 1050000,
    intakes: 'Apr · Oct',
    pswVisa: '18 Months Job Seeker',
    minIelts: 6.5,
    universities: ['TU Munich', 'RWTH Aachen', 'TU Berlin', 'Universität Stuttgart'],
    highlights: 'Public universities charge virtually zero tuition for English-taught Masters in Engineering, Data & Automotive.',
  },
  {
    id: 'ireland',
    country: 'Ireland',
    category: 'Study',
    tag: 'EU Tech Hub',
    image: GP_IMAGES.ireland,
    tuitionRange: '₹11L – ₹18L / yr',
    avgCostInr: 1500000,
    intakes: 'Jan · Sep',
    pswVisa: '2 Years Stay-Back',
    minIelts: 6.5,
    universities: ['Trinity College Dublin', 'UCD', 'University of Galway', 'NCI'],
    highlights: 'European HQ for Google, Meta, Apple & Pfizer with 1-year Masters programs and booming fintech/pharma jobs.',
  },
];

export const COACHING_PROGRAMS = [
  {
    id: 'ielts-intensive',
    name: 'IELTS Academic / General',
    duration: '8 Weeks · Mon–Fri',
    fee: '₹14,500',
    badge: 'Most Popular',
    target: 'Target Band 7.5+',
    features: [
      'British Council & IDP certified trainers',
      '12 full-length CBT mock tests with feedback',
      '1-on-1 speaking & writing band clinic',
      'Free grammar & vocabulary booster module',
    ],
  },
  {
    id: 'pte-fasttrack',
    name: 'PTE Academic Fast-Track',
    duration: '5 Weeks · Daily Labs',
    fee: '₹12,000',
    badge: 'Fast Results',
    target: 'Target Score 68+',
    features: [
      'AI-scored simulated exam portal access',
      'Proven template strategies for Speaking & Essay',
      'Flexible morning, evening & weekend batches',
      '20+ scored sectional practice tests',
    ],
  },
  {
    id: 'gre-toefl',
    name: 'GRE / TOEFL USA Track',
    duration: '10 Weeks · Hybrid',
    fee: '₹24,000',
    badge: 'USA Scholars',
    target: 'Target 320+ / 105+',
    features: [
      'Quant mastery + adaptive Verbal drills',
      'SOP & LOR editing by Ivy-alumni mentors',
      'Scholarship & assistantship strategy sessions',
      '6 months recorded class archive access',
    ],
  },
];

export const ROADMAP_STEPS = [
  { step: '01', title: 'Free Profile Audit', desc: 'Evaluate GPA, IELTS/PTE, budget, gap years & target career outcomes with a senior counselor.' },
  { step: '02', title: 'Shortlist & SOP Craft', desc: 'Apply to 4–6 right-fit universities with polished SOPs, LORs, and scholarship essays.' },
  { step: '03', title: 'Offer Letter & Loan', desc: 'Secure conditional/unconditional offers, education loan sanctions, and GIC/blocked accounts.' },
  { step: '04', title: 'Visa Filing & Pre-Departure', desc: 'File airtight visa docs, run mock embassy interviews, and join our airport & housing network.' },
];

export const PARTNER_UNIS = [
  'University of Toronto',
  'Monash University',
  'Manchester',
  'Trinity Dublin',
  'ASU',
  'TU Munich',
];

export const SUCCESS_STORIES = [
  {
    name: 'Priya Patel',
    dest: 'Canada · MSc Data Science',
    uni: 'University of Waterloo',
    scholarship: '₹8.5L Merit Award',
    quote: 'From my IELTS 8.0 coaching in Ahmedabad to SOP edits and a smooth visa approval in 19 days, GlobalPath guided every step transparently.',
  },
  {
    name: 'Devansh Shah',
    dest: 'Germany · MEng Automotive',
    uni: 'RWTH Aachen',
    scholarship: 'Zero Tuition Track',
    quote: 'I almost gave up on APS and blocked account paperwork. Their Europe desk handled everything and got me into my dream public university.',
  },
  {
    name: 'Neha Kulkarni',
    dest: 'UK · MBA Finance',
    uni: 'University of Manchester',
    scholarship: '£6,000 Bursary',
    quote: 'Zero hidden fees, real mock visa interviews, and a counselor who answered every late-night question from my parents.',
  },
];

export const GP_FAQS = [
  {
    q: 'Do you charge counseling fees for partner university applications?',
    a: 'No. Initial profile assessment, university shortlisting, application filing, and visa guidance for our 350+ partner institutions across Canada, UK, Australia, USA, Germany, and Ireland are completely transparent with zero hidden commissions.',
  },
  {
    q: 'How much IELTS or PTE score do I need for 2027 intakes?',
    a: 'Most undergraduate and postgraduate programs require IELTS 6.0–6.5 overall (no band below 5.5–6.0) or PTE 58–65. Several UK and Irish universities also offer IELTS waivers for students with 70%+ in Class 12 English.',
  },
  {
    q: 'Can you help arrange education loans without collateral?',
    a: 'Yes. We partner with HDFC Credila, Axis Bank, ICICI, and global lenders like Prodigy Finance & MPOWER to help eligible students secure both collateral and non-collateral education loans quickly.',
  },
];

export const FORMAT_INR = (val) => '₹' + Math.round(val).toLocaleString('en-IN');
