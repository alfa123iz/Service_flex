import ServicePage from './ServicePage'

const data = {
  badge: 'Electrician Services',
  icon: '🔌',
  heroBg: 'linear-gradient(135deg,#e8eaf6 0%,#fff 100%)',
  title: 'Certified electricians for all home needs',
  subtitle: 'Safe, reliable electrical repairs and installations. Licensed electricians, 30-day warranty.',
  pills: ['⚡ Licensed Electricians', '🛡️ 30-Day Warranty', '🔒 Safety Certified', '⚡ Same-Day Service'],
  heroStats: [
    { value: '22K+', label: 'Jobs completed' },
    { value: '4.7★', label: 'Avg rating' },
    { value: '30day', label: 'Warranty' },
  ],
  packages: [
    {
      title: 'Fault Repair', tag: 'Most Common', tagColor: '#283593',
      price: '₹399', originalPrice: '₹599', duration: '1–2 hrs', rating: 4.7, reviews: 4231,
      includes: ['Fault diagnosis', 'Switch & socket repair', 'Fuse replacement', 'Wiring check', 'Safety test'],
    },
    {
      title: 'Fan & Light Fitting', tag: 'Quick Fix', tagColor: '#136f63',
      price: '₹299', originalPrice: '₹499', duration: '30–60 min', rating: 4.8, reviews: 5109,
      includes: ['Ceiling fan installation', 'Light fixture fitting', 'Regulator installation', 'Wiring connection', 'Testing & demo'],
    },
    {
      title: 'Full Home Wiring', tag: 'Complete', tagColor: '#7b3fa0',
      price: '₹8,999', originalPrice: '₹11,999', duration: '2–3 days', rating: 4.9, reviews: 432,
      includes: ['Complete wiring plan', 'MCB & DB installation', 'All rooms wiring', 'Earthing setup', 'Safety audit', '1-year warranty'],
    },
  ],
  addOns: [
    { name: 'CCTV Installation', price: '₹1,999', icon: '📷' },
    { name: 'Inverter Setup',    price: '₹799',   icon: '🔋' },
    { name: 'Doorbell Fitting',  price: '₹199',   icon: '🔔' },
    { name: 'Exhaust Fan Fit',   price: '₹299',   icon: '💨' },
  ],
  professionals: [
    { name: 'Anil Electrician',  experience: '10 yrs', rating: 4.9, jobs: 876, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#283593,#7986cb)' },
    { name: 'Raju Electrician',  experience: '7 yrs',  rating: 4.7, jobs: 634, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Sanjay Electrician',experience: '8 yrs',  rating: 4.8, jobs: 712, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#7b3fa0,#a855f7)' },
    { name: 'Mohan Electrician', experience: '6 yrs',  rating: 4.6, jobs: 489, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#ef8354,#f5a623)' },
  ],
  steps: [
    ['📱', 'Book Online',    'Describe the electrical issue and choose a time slot.'],
    ['⚡', 'Pro Arrives',    'Licensed electrician arrives with tools and parts.'],
    ['🔍', 'Diagnose & Fix', 'Safe diagnosis and repair with full transparency.'],
    ['✅', 'Test & Pay',     'Safety test done before payment. Warranty provided.'],
  ],
  included: ['Licensed certified electricians', 'ISI-marked materials used', '30-day repair warranty', 'Safety audit after work', 'Transparent billing', 'Post-work safety certificate'],
  reviews: [
    { name: 'Deepak Sharma',  stars: 5, location: 'Delhi',     message: 'Electrical fault fixed quickly and safely. The electrician was professional and explained the issue clearly.' },
    { name: 'Meena Iyer',     stars: 5, location: 'Chennai',   message: 'Fan and light fitting done perfectly. The electrician was neat and cleaned up after the work.' },
    { name: 'Arun Gupta',     stars: 4, location: 'Mumbai',    message: 'Good service. Full home wiring was done in 2 days. Quality of work was excellent.' },
    { name: 'Sunita Rao',     stars: 5, location: 'Hyderabad', message: 'CCTV installation was smooth. The electrician set up everything and gave a full demo. Very happy!' },
  ],
  faqs: [
    { q: 'Are your electricians licensed?', a: 'Yes. All our electricians hold valid electrical licenses and are safety certified.' },
    { q: 'Do you use ISI-marked materials?', a: 'Yes. We only use ISI-marked wires, switches and fittings for all electrical work.' },
    { q: 'Is there a warranty on electrical repairs?', a: 'Yes. All electrical repairs come with a 30-day warranty. Full home wiring has a 1-year warranty.' },
    { q: 'Can you handle emergency electrical issues?', a: 'Yes. We offer priority slots for urgent electrical faults and power failures.' },
  ],
}

export default function ElectricianPage() { return <ServicePage service={data} /> }
