import ServicePage from './ServicePage'

const data = {
  badge: 'Painting Services',
  icon: '🖌️',
  heroBg: 'linear-gradient(135deg,#fff8e1 0%,#fff 100%)',
  title: 'Professional home painting services',
  subtitle: 'Expert painters for interior, exterior and texture painting. Premium paints, clean finish guaranteed.',
  pills: ['🖌️ Expert Painters', '🎨 Premium Paints', '🧹 Zero Mess', '🛡️ 1-Year Warranty'],
  heroStats: [
    { value: '12K+', label: 'Rooms painted' },
    { value: '4.8★', label: 'Avg rating' },
    { value: '1 yr', label: 'Paint warranty' },
  ],
  packages: [
    {
      title: 'Room Painting', tag: 'Most Popular', tagColor: '#f57f17',
      price: '₹2,999', originalPrice: '₹3,999', duration: '1 day', rating: 4.8, reviews: 2109,
      includes: ['Wall preparation', 'Putty application', 'Primer coat', '2 coats of paint', 'Clean-up after work', 'Up to 150 sq ft'],
    },
    {
      title: 'Full Home Painting', tag: 'Best Value', tagColor: '#136f63',
      price: '₹14,999', originalPrice: '₹19,999', duration: '3–5 days', rating: 4.9, reviews: 876,
      includes: ['All rooms & hall', 'Wall preparation & putty', 'Primer + 2 coats', 'Ceiling painting', 'Door & window frames', 'Daily clean-up'],
    },
    {
      title: 'Texture Painting', tag: 'Premium', tagColor: '#7b3fa0',
      price: '₹4,999', originalPrice: '₹6,999', duration: '1–2 days', rating: 4.9, reviews: 543,
      includes: ['Design consultation', 'Wall preparation', 'Texture base coat', 'Custom texture finish', 'Accent wall option', 'Up to 150 sq ft'],
    },
  ],
  addOns: [
    { name: 'Waterproofing',    price: '₹3,499', icon: '💧' },
    { name: 'Wood Polish',      price: '₹1,499', icon: '🪵' },
    { name: 'Wallpaper Fixing', price: '₹2,999', icon: '🗞️' },
    { name: 'Grill Painting',   price: '₹999',   icon: '🔲' },
  ],
  professionals: [
    { name: 'Ramesh Painter',  experience: '12 yrs', rating: 4.9, jobs: 432, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#f57f17,#ffcc02)' },
    { name: 'Sunil Painter',   experience: '8 yrs',  rating: 4.8, jobs: 312, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Ganesh Painter',  experience: '10 yrs', rating: 4.7, jobs: 389, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#7b3fa0,#a855f7)' },
    { name: 'Prakash Painter', experience: '7 yrs',  rating: 4.8, jobs: 267, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
  ],
  steps: [
    ['📱', 'Book & Consult',  'Book online and get a free colour consultation.'],
    ['🎨', 'Pro Arrives',     'Expert painters arrive with premium paints and tools.'],
    ['🖌️', 'Painting Done',   'Clean, precise painting with daily progress updates.'],
    ['✅', 'Inspect & Pay',   'Inspect every wall before making payment.'],
  ],
  included: ['Expert certified painters', 'Premium branded paints', 'Wall preparation & putty', 'Daily clean-up', '1-year paint warranty', 'Free colour consultation'],
  reviews: [
    { name: 'Vikram Mehta',  stars: 5, location: 'Mumbai',    message: 'Full home painting done in 4 days. The finish is flawless and the team was very professional. Highly recommend!' },
    { name: 'Anita Sharma',  stars: 5, location: 'Delhi',     message: 'Texture painting on the accent wall looks stunning. The painter had great design sense.' },
    { name: 'Suresh Nair',   stars: 4, location: 'Kochi',     message: 'Good painting service. Minor delay but the quality was excellent. Clean finish throughout.' },
    { name: 'Priya Gupta',   stars: 5, location: 'Bangalore', message: 'Room painting was done perfectly. The colour consultation was very helpful. Will book again!' },
  ],
  faqs: [
    { q: 'Do I need to move furniture before painting?', a: 'Our team will help move light furniture. We recommend moving valuables beforehand.' },
    { q: 'Which paint brands do you use?', a: 'We use premium brands like Asian Paints, Berger and Nerolac. You can also request a specific brand.' },
    { q: 'How long does the paint take to dry?', a: 'Each coat takes 4–6 hours to dry. We apply 2 coats with drying time in between.' },
    { q: 'Is there a warranty on the painting work?', a: 'Yes. We provide a 1-year warranty on paint peeling and workmanship defects.' },
  ],
}

export default function PaintingPage() { return <ServicePage service={data} /> }
