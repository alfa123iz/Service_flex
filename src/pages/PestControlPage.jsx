import ServicePage from './ServicePage'

const data = {
  badge: 'Pest Control',
  icon: '🐛',
  heroBg: 'linear-gradient(135deg,#f9fbe7 0%,#fff 100%)',
  title: 'Safe and effective pest control at home',
  subtitle: 'Government-approved chemicals, certified technicians. Cockroaches, rodents, termites and more.',
  pills: ['🧪 Govt-Approved Chemicals', '👨‍🔬 Certified Technicians', '🛡️ 3-Month Warranty', '🌿 Eco-Friendly Options'],
  heroStats: [
    { value: '18K+', label: 'Homes treated' },
    { value: '4.8★', label: 'Avg rating' },
    { value: '3 mo', label: 'Warranty' },
  ],
  packages: [
    {
      title: 'Cockroach Control', tag: 'Most Popular', tagColor: '#558b2f',
      price: '₹999', originalPrice: '₹1,499', duration: '1–2 hrs', rating: 4.8, reviews: 3876,
      includes: ['Gel bait treatment', 'Spray in kitchen & bathroom', 'Crack & crevice treatment', 'Safe for food areas', '3-month warranty'],
    },
    {
      title: 'General Pest Control', tag: 'Best Value', tagColor: '#ef8354',
      price: '₹1,299', originalPrice: '₹1,899', duration: '2–3 hrs', rating: 4.7, reviews: 2543,
      includes: ['Cockroach treatment', 'Ant control', 'Spider removal', 'Mosquito spray', 'All rooms covered', '3-month warranty'],
    },
    {
      title: 'Termite Treatment', tag: 'Specialist', tagColor: '#7b3fa0',
      price: '₹3,499', originalPrice: '₹4,999', duration: '4–6 hrs', rating: 4.9, reviews: 876,
      includes: ['Soil treatment', 'Wood treatment', 'Drilling & injection', 'Anti-termite barrier', 'Annual warranty', 'Inspection report'],
    },
  ],
  addOns: [
    { name: 'Rodent Control',  price: '₹799',   icon: '🐀' },
    { name: 'Bed Bug Treatment',price: '₹1,499', icon: '🛏️' },
    { name: 'Mosquito Fogging', price: '₹599',   icon: '🦟' },
    { name: 'Lizard Control',   price: '₹499',   icon: '🦎' },
  ],
  professionals: [
    { name: 'Rajesh Pest Pro',  experience: '8 yrs', rating: 4.9, jobs: 654, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#558b2f,#aed581)' },
    { name: 'Sunil Pest Pro',   experience: '6 yrs', rating: 4.7, jobs: 489, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Mohan Pest Pro',   experience: '7 yrs', rating: 4.8, jobs: 567, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#7b3fa0,#a855f7)' },
    { name: 'Dinesh Pest Pro',  experience: '5 yrs', rating: 4.6, jobs: 378, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#ef8354,#f5a623)' },
  ],
  steps: [
    ['📱', 'Book Online',    'Select pest type, home size and preferred time.'],
    ['👨‍🔬', 'Pro Arrives',   'Certified technician arrives with approved chemicals.'],
    ['🧪', 'Treatment Done', 'Targeted treatment applied safely in all affected areas.'],
    ['🛡️', 'Warranty Given', 'Get a 3-month warranty certificate after service.'],
  ],
  included: ['Govt-approved chemicals', 'Certified pest technicians', '3-month service warranty', 'Safe for children & pets (post-dry)', 'Inspection report', 'Follow-up visit if needed'],
  reviews: [
    { name: 'Neha Sharma',   stars: 5, location: 'Delhi',     message: 'Cockroach problem completely solved. No sign of them after 2 months. The treatment was thorough and safe.' },
    { name: 'Ravi Pillai',   stars: 5, location: 'Chennai',   message: 'Termite treatment was done professionally. Got a detailed inspection report. Very satisfied!' },
    { name: 'Sunita Gupta',  stars: 4, location: 'Mumbai',    message: 'General pest control was effective. Minor smell for a day but completely gone after that.' },
    { name: 'Arun Kumar',    stars: 5, location: 'Bangalore', message: 'Bed bug treatment worked perfectly. The technician was thorough and explained the process clearly.' },
  ],
  faqs: [
    { q: 'Are the chemicals safe for children and pets?', a: 'Yes. Once the treated surfaces dry (2–3 hours), the area is completely safe for children and pets.' },
    { q: 'Do I need to vacate the house during treatment?', a: 'For general pest control, you can stay. For fumigation, we recommend vacating for 4–6 hours.' },
    { q: 'What is covered under the 3-month warranty?', a: 'If pests reappear within 3 months, we will re-treat at no extra cost.' },
    { q: 'How do I prepare before the technician arrives?', a: 'Clear kitchen counters, cover food items and keep pets in a separate room during treatment.' },
  ],
}

export default function PestControlPage() { return <ServicePage service={data} /> }
