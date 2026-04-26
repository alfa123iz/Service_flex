import ServicePage from './ServicePage'

const data = {
  badge: 'Plumbing Services',
  icon: '🔧',
  heroBg: 'linear-gradient(135deg,#fff3e0 0%,#fff 100%)',
  title: 'Reliable plumbing repairs at your doorstep',
  subtitle: 'Certified plumbers for leaks, blockages, installations and more. Same-day service available.',
  pills: ['🔧 Certified Plumbers', '⚡ Same-Day Service', '🛡️ 30-Day Warranty', '💰 Upfront Pricing'],
  heroStats: [
    { value: '20K+', label: 'Jobs completed' },
    { value: '4.7★', label: 'Avg rating' },
    { value: '30day', label: 'Warranty' },
  ],
  packages: [
    {
      title: 'Leak Repair', tag: 'Most Common', tagColor: '#e65100',
      price: '₹299', originalPrice: '₹499', duration: '1 hr', rating: 4.7, reviews: 3456,
      includes: ['Pipe leak detection', 'Joint sealing', 'Tap washer replacement', 'Pressure check', 'Post-repair test'],
    },
    {
      title: 'Drain Unblocking', tag: 'Quick Fix', tagColor: '#136f63',
      price: '₹399', originalPrice: '₹599', duration: '1–2 hrs', rating: 4.6, reviews: 2109,
      includes: ['Kitchen drain unblocking', 'Bathroom drain clearing', 'Pipe jetting', 'Odour treatment', 'Flow test'],
    },
    {
      title: 'Bathroom Fitting', tag: 'Installation', tagColor: '#7b3fa0',
      price: '₹1,499', originalPrice: '₹1,999', duration: '3–4 hrs', rating: 4.8, reviews: 1234,
      includes: ['Toilet installation', 'Wash basin fitting', 'Shower head setup', 'Tap installation', 'Waterproofing check'],
    },
  ],
  addOns: [
    { name: 'Tap Replacement',   price: '₹199', icon: '🚿' },
    { name: 'Flush Tank Repair', price: '₹249', icon: '🚽' },
    { name: 'Water Heater Fix',  price: '₹399', icon: '🌡️' },
    { name: 'Pipe Insulation',   price: '₹299', icon: '🔩' },
  ],
  professionals: [
    { name: 'Rahul Verma',   experience: '9 yrs', rating: 4.9, jobs: 743, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#e65100,#ff8a65)' },
    { name: 'Suresh Pal',    experience: '6 yrs', rating: 4.7, jobs: 512, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Manoj Kumar',   experience: '7 yrs', rating: 4.8, jobs: 634, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#7b3fa0,#a855f7)' },
    { name: 'Dinesh Singh',  experience: '5 yrs', rating: 4.6, jobs: 389, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
  ],
  steps: [
    ['📱', 'Book Online',   'Describe the issue and select a convenient time slot.'],
    ['🔧', 'Pro Arrives',   'Certified plumber arrives with tools and spare parts.'],
    ['🔍', 'Diagnose & Fix','Transparent diagnosis shared before work begins.'],
    ['✅', 'Test & Pay',    'Post-repair test done. Pay only after satisfaction.'],
  ],
  included: ['Certified plumbers', 'Tools and spare parts', '30-day repair warranty', 'Transparent billing', 'Post-repair leak test', 'Clean-up after work'],
  reviews: [
    { name: 'Suresh Iyer',   stars: 5, location: 'Chennai',   message: 'Pipe leak fixed in 30 minutes. The plumber was professional and cleaned up after the work. Excellent!' },
    { name: 'Meena Joshi',   stars: 4, location: 'Pune',      message: 'Drain unblocking was done efficiently. Minor delay but the quality of work was good.' },
    { name: 'Arun Pillai',   stars: 5, location: 'Kochi',     message: 'Bathroom fitting was perfect. The plumber was skilled and the installation looks great.' },
    { name: 'Geeta Sharma',  stars: 5, location: 'Jaipur',    message: 'Quick response for an emergency leak. Saved us from major water damage. Highly recommend!' },
  ],
  faqs: [
    { q: 'Do you handle emergency plumbing calls?', a: 'Yes. We offer priority slots for urgent plumbing issues like burst pipes and major leaks.' },
    { q: 'Are spare parts included in the price?', a: 'Basic parts are included. For major replacements, parts are charged separately with full transparency.' },
    { q: 'Do you provide a warranty on repairs?', a: 'Yes. All plumbing repairs come with a 30-day warranty. We will revisit for free if the issue recurs.' },
    { q: 'Can you fix issues in apartments?', a: 'Yes. We work in apartments, villas, offices and commercial spaces.' },
  ],
}

export default function PlumbingPage() { return <ServicePage service={data} /> }
