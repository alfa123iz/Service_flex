import ServicePage from './ServicePage'

const data = {
  badge: 'Home Cleaning',
  icon: '🧹',
  heroBg: 'linear-gradient(135deg,#e8f5e9 0%,#fff 100%)',
  title: 'Professional home cleaning at your doorstep',
  subtitle: 'Trained cleaners with branded products. Checklist-based service with 48-hr re-clean guarantee.',
  pills: ['✅ Verified Pros', '🧴 Supplies Included', '🔁 Free Re-clean', '📋 Checklist Based'],
  heroStats: [
    { value: '50K+', label: 'Bookings done' },
    { value: '4.8★', label: 'Avg rating' },
    { value: '48hr', label: 'Re-clean guarantee' },
  ],
  packages: [
    {
      title: 'Express Cleaning', tag: 'Most Popular', tagColor: '#136f63',
      price: '₹1,199', originalPrice: '₹1,799', duration: '2–3 hrs', rating: 4.8, reviews: 3241,
      includes: ['Living room dusting & mopping', 'Bathroom surface cleaning', 'Kitchen countertop wipe', 'Trash removal', 'Floor sanitization'],
    },
    {
      title: 'Deep Cleaning', tag: 'Best Value', tagColor: '#ef8354',
      price: '₹2,799', originalPrice: '₹3,999', duration: '4–6 hrs', rating: 4.9, reviews: 5102,
      includes: ['Full home deep clean', 'Kitchen degreasing', 'Bathroom descaling', 'Fan & window cleaning', 'Sofa vacuuming', 'Inside cabinet wipe'],
    },
    {
      title: 'Move-In / Move-Out', tag: 'Complete', tagColor: '#7b3fa0',
      price: '₹4,299', originalPrice: '₹5,999', duration: '6–8 hrs', rating: 4.9, reviews: 1876,
      includes: ['Empty house preparation', 'Room-by-room intensive clean', 'Balcony & terrace', 'Inside cabinets & drawers', 'Post-clean inspection', 'Waste disposal'],
    },
  ],
  addOns: [
    { name: 'Sofa Shampooing',  price: '₹999',   icon: '🛋️' },
    { name: 'Carpet Cleaning',  price: '₹1,199', icon: '🪣' },
    { name: 'Fridge Cleaning',  price: '₹499',   icon: '🧊' },
    { name: 'Balcony Cleaning', price: '₹399',   icon: '🌿' },
  ],
  professionals: [
    { name: 'Ravi Kumar',   experience: '5 yrs', rating: 4.9, jobs: 312, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Sunita Devi',  experience: '4 yrs', rating: 4.8, jobs: 278, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#ef8354,#f5a623)' },
    { name: 'Meena Bai',    experience: '6 yrs', rating: 4.9, jobs: 401, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#7b3fa0,#a855f7)' },
    { name: 'Ramesh Yadav', experience: '3 yrs', rating: 4.7, jobs: 189, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
  ],
  steps: [
    ['📱', 'Book Online',   'Select package, date and time slot in under 2 minutes.'],
    ['👷', 'Pro Arrives',   'Verified professional arrives with all supplies on time.'],
    ['🧹', 'Service Done',  'Checklist-based cleaning with real-time progress updates.'],
    ['⭐', 'Rate & Pay',    'Pay after the job and share your feedback.'],
  ],
  included: ['Trained & verified professionals', 'Branded cleaning products', 'Real-time in-app support', 'Digital invoice', '48-hr re-clean guarantee', 'Damage protection cover'],
  reviews: [
    { name: 'Priya Sharma',   stars: 5, location: 'Mumbai', message: 'The cleaner arrived on time and did a thorough job. Bathroom tiles look brand new. Will rebook every month!' },
    { name: 'Anjali Mehta',   stars: 5, location: 'Delhi',  message: 'Deep cleaning was worth every rupee. Kitchen looks spotless. The team was professional and quick.' },
    { name: 'Rohit Gupta',    stars: 4, location: 'Pune',   message: 'Good service overall. Minor delay but the quality of cleaning was excellent. Highly recommend.' },
    { name: 'Kavita Nair',    stars: 5, location: 'Bangalore', message: 'Move-out cleaning was perfect. Got my full security deposit back thanks to their thorough work!' },
  ],
  faqs: [
    { q: 'Do I need to provide cleaning supplies?', a: 'No. Our professionals bring all required cleaning products and equipment.' },
    { q: 'How many professionals will come?', a: 'Depending on the package, 1–3 professionals will be assigned to your booking.' },
    { q: 'Is there a service warranty?', a: 'Yes. If you are not satisfied, we will re-clean within 48 hours at no extra cost.' },
    { q: 'Can I reschedule my booking?', a: 'Yes, you can reschedule up to 2 hours before the scheduled time from your booking history.' },
    { q: 'Are the cleaning products safe for children and pets?', a: 'Yes. We use eco-friendly, non-toxic cleaning products that are safe for kids and pets.' },
  ],
}

export default function CleanerPage() { return <ServicePage service={data} /> }
