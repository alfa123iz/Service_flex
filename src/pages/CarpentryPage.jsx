import ServicePage from './ServicePage'

const data = {
  badge: 'Carpentry Services',
  icon: '🪚',
  heroBg: 'linear-gradient(135deg,#fbe9e7 0%,#fff 100%)',
  title: 'Expert carpentry and woodwork at home',
  subtitle: 'Skilled carpenters for furniture repair, installation, custom woodwork and more.',
  pills: ['🪚 Skilled Carpenters', '🛠️ All Tools Included', '🛡️ 30-Day Warranty', '📐 Custom Work'],
  heroStats: [
    { value: '15K+', label: 'Jobs completed' },
    { value: '4.8★', label: 'Avg rating' },
    { value: '30day', label: 'Warranty' },
  ],
  packages: [
    {
      title: 'Furniture Repair', tag: 'Most Common', tagColor: '#bf360c',
      price: '₹499', originalPrice: '₹799', duration: '1–2 hrs', rating: 4.8, reviews: 2341,
      includes: ['Chair & table repair', 'Hinge replacement', 'Drawer fixing', 'Wood polishing', 'Screw tightening'],
    },
    {
      title: 'Door & Window Fix', tag: 'Quick Fix', tagColor: '#136f63',
      price: '₹599', originalPrice: '₹899', duration: '1–2 hrs', rating: 4.7, reviews: 1876,
      includes: ['Door alignment', 'Lock & handle fitting', 'Window frame repair', 'Hinge oiling', 'Weather strip fitting'],
    },
    {
      title: 'Wardrobe Installation', tag: 'Installation', tagColor: '#7b3fa0',
      price: '₹1,999', originalPrice: '₹2,799', duration: '3–5 hrs', rating: 4.9, reviews: 987,
      includes: ['Wardrobe assembly', 'Wall mounting', 'Shelf installation', 'Mirror fitting', 'Handle & lock setup'],
    },
  ],
  addOns: [
    { name: 'Wood Polishing',   price: '₹399', icon: '✨' },
    { name: 'Shelf Fitting',    price: '₹299', icon: '📚' },
    { name: 'TV Unit Assembly', price: '₹599', icon: '📺' },
    { name: 'Bed Assembly',     price: '₹799', icon: '🛏️' },
  ],
  professionals: [
    { name: 'Suresh Kumar',  experience: '10 yrs', rating: 4.9, jobs: 891, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#bf360c,#ff8a65)' },
    { name: 'Ramesh Tiwari', experience: '7 yrs',  rating: 4.8, jobs: 634, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Ganesh Rao',    experience: '8 yrs',  rating: 4.7, jobs: 712, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#7b3fa0,#a855f7)' },
    { name: 'Prakash Nair',  experience: '6 yrs',  rating: 4.8, jobs: 523, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
  ],
  steps: [
    ['📱', 'Book Online',   'Describe the carpentry work and choose a time slot.'],
    ['🪚', 'Pro Arrives',   'Skilled carpenter arrives with all required tools.'],
    ['📐', 'Work Done',     'Precise, clean carpentry work completed on-site.'],
    ['✅', 'Inspect & Pay', 'Inspect the work before making payment.'],
  ],
  included: ['Skilled certified carpenters', 'All tools and hardware', '30-day workmanship warranty', 'Clean-up after work', 'Transparent billing', 'Post-work inspection'],
  reviews: [
    { name: 'Karan Mehta',   stars: 5, location: 'Delhi',     message: 'Wardrobe installation was perfect. The carpenter was skilled and finished ahead of schedule. Great experience!' },
    { name: 'Sunita Rao',    stars: 5, location: 'Hyderabad', message: 'Door alignment fixed perfectly. No more squeaking. The carpenter was professional and tidy.' },
    { name: 'Amit Sharma',   stars: 4, location: 'Mumbai',    message: 'Furniture repair done well. Minor delay but the quality of work was excellent.' },
    { name: 'Rekha Pillai',  stars: 5, location: 'Kochi',     message: 'Bed assembly was quick and sturdy. The carpenter explained everything clearly. Will book again!' },
  ],
  faqs: [
    { q: 'Do carpenters bring their own tools?', a: 'Yes. All carpenters arrive fully equipped with professional tools and hardware.' },
    { q: 'Can you do custom furniture work?', a: 'Yes. We offer custom woodwork including shelves, cabinets and furniture modifications.' },
    { q: 'Is there a warranty on the work?', a: 'Yes. All carpentry work comes with a 30-day warranty on workmanship.' },
    { q: 'Do you work on weekends?', a: 'Yes. We are available 7 days a week from 8 AM to 8 PM.' },
  ],
}

export default function CarpentryPage() { return <ServicePage service={data} /> }
