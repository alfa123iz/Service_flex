import ServicePage from './ServicePage'

const data = {
  badge: 'AC Repair & Service',
  icon: '❄️',
  heroBg: 'linear-gradient(135deg,#e3f2fd 0%,#fff 100%)',
  title: 'Fast AC repair by certified technicians',
  subtitle: 'Same-day slots. Transparent pricing, 30-day service warranty and genuine spare parts.',
  pills: ['🔧 Certified Techs', '📦 Genuine Parts', '🛡️ 30-Day Warranty', '⚡ Same-Day Slots'],
  heroStats: [
    { value: '30K+', label: 'ACs serviced' },
    { value: '4.7★', label: 'Avg rating' },
    { value: '30day', label: 'Warranty' },
  ],
  packages: [
    {
      title: 'AC Service & Cleaning', tag: 'Best Seller', tagColor: '#136f63',
      price: '₹799', originalPrice: '₹1,199', duration: '1–2 hrs', rating: 4.8, reviews: 6231,
      includes: ['Filter wash & dry', 'Indoor unit cleaning', 'Outdoor unit check', 'Cooling performance test', 'Gas pressure check'],
    },
    {
      title: 'AC Repair', tag: 'Most Booked', tagColor: '#ef8354',
      price: '₹499', originalPrice: '₹799', duration: '1–2 hrs', rating: 4.7, reviews: 4109,
      includes: ['Fault diagnosis', 'Compressor check', 'PCB inspection', 'Capacitor test', 'Repair + testing'],
    },
    {
      title: 'Gas Refill & Leak Fix', tag: 'Seasonal', tagColor: '#1565c0',
      price: '₹1,599', originalPrice: '₹2,199', duration: '2–3 hrs', rating: 4.6, reviews: 2876,
      includes: ['Leak detection', 'Pressure test', 'Gas refill (R22/R32/R410A)', 'Post-refill cooling check', 'Pipe sealing'],
    },
    {
      title: 'AC Installation', tag: 'New AC', tagColor: '#7b3fa0',
      price: '₹1,099', originalPrice: '₹1,499', duration: '2–3 hrs', rating: 4.9, reviews: 3210,
      includes: ['Safe wall mounting', 'Copper pipe routing', 'Drainage setup', 'Electrical connection', 'Post-install testing'],
    },
  ],
  addOns: [
    { name: 'Stabilizer Fitting', price: '₹299', icon: '⚡' },
    { name: 'Copper Pipe Extra',  price: '₹199', icon: '🔩' },
    { name: 'Drain Pipe Ext.',    price: '₹149', icon: '💧' },
    { name: 'AC Cover Fitting',   price: '₹99',  icon: '🛡️' },
  ],
  professionals: [
    { name: 'Aman Patel',    experience: '7 yrs', rating: 4.9, jobs: 521, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
    { name: 'Vikram Sharma', experience: '5 yrs', rating: 4.7, jobs: 389, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Deepak Singh',  experience: '6 yrs', rating: 4.8, jobs: 412, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#ef8354,#f5a623)' },
    { name: 'Sunil Verma',   experience: '4 yrs', rating: 4.6, jobs: 267, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#7b3fa0,#a855f7)' },
  ],
  steps: [
    ['📱', 'Book Online',    'Choose service type, date and preferred time slot.'],
    ['🔧', 'Tech Arrives',   'Certified technician arrives with tools and spare parts.'],
    ['🔍', 'Diagnose & Fix', 'Transparent diagnosis shared before any repair begins.'],
    ['✅', 'Test & Pay',     'Post-repair performance test done before you pay.'],
  ],
  included: ['Certified AC technicians', 'Genuine spare parts', '30-day repair warranty', 'Before & after performance report', 'Transparent billing', 'Post-service support'],
  reviews: [
    { name: 'Aman Gupta',    stars: 5, location: 'Delhi',     message: 'AC technician diagnosed the issue in 10 minutes and fixed it in under an hour. Transparent pricing, no hidden charges.' },
    { name: 'Sneha Kapoor',  stars: 5, location: 'Mumbai',    message: 'Gas refill done perfectly. AC is cooling much better now. The technician was very professional and explained everything.' },
    { name: 'Rajesh Kumar',  stars: 4, location: 'Hyderabad', message: 'Good service. Technician was knowledgeable. Took a bit longer than expected but the repair quality was excellent.' },
    { name: 'Pooja Iyer',    stars: 5, location: 'Chennai',   message: 'New AC installation was smooth and quick. The team cleaned up after themselves. Very impressed!' },
  ],
  faqs: [
    { q: 'How often should I service my AC?', a: 'Ideally once before summer and once after. Regular servicing improves efficiency and extends lifespan.' },
    { q: 'What if the problem is not fixed in one visit?', a: 'We offer a 30-day service warranty. If the issue recurs, we will revisit at no extra charge.' },
    { q: 'Do you carry spare parts?', a: 'Our technicians carry common spare parts. For rare parts, we will source and schedule a follow-up visit.' },
    { q: 'Can I book for multiple ACs?', a: 'Yes. You can add multiple units during booking and get a bundled discount.' },
    { q: 'Which AC brands do you service?', a: 'We service all major brands including Samsung, LG, Daikin, Voltas, Blue Star, Hitachi, Carrier and Panasonic.' },
  ],
}

export default function AcRepairPage() { return <ServicePage service={data} /> }
