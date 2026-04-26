import ServicePage from './ServicePage'

const data = {
  badge: 'Salon for Women',
  icon: '💇',
  heroBg: 'linear-gradient(135deg,#fce4ec 0%,#fff 100%)',
  title: 'Premium salon services at home for women',
  subtitle: 'Professional beauticians with hygienic kits. Enjoy salon-quality treatments without stepping out.',
  pills: ['💄 Certified Beauticians', '🧴 Hygienic Kits', '⏰ On-Time Service', '🌸 Premium Products'],
  heroStats: [
    { value: '40K+', label: 'Sessions done' },
    { value: '4.9★', label: 'Avg rating' },
    { value: '100%', label: 'Hygienic kits' },
  ],
  packages: [
    {
      title: 'Classic Facial', tag: 'Most Popular', tagColor: '#e91e8c',
      price: '₹699', originalPrice: '₹999', duration: '1 hr', rating: 4.9, reviews: 5432,
      includes: ['Deep cleansing', 'Exfoliation', 'Steam & extraction', 'Face massage', 'Moisturizing mask', 'Sunscreen application'],
    },
    {
      title: 'Full Body Waxing', tag: 'Best Value', tagColor: '#ef8354',
      price: '₹1,199', originalPrice: '₹1,699', duration: '1.5–2 hrs', rating: 4.8, reviews: 3876,
      includes: ['Arms & underarms', 'Legs (full)', 'Back & stomach', 'Bikini line', 'Post-wax soothing lotion'],
    },
    {
      title: 'Bridal Package', tag: 'Premium', tagColor: '#7b3fa0',
      price: '₹4,999', originalPrice: '₹6,999', duration: '3–4 hrs', rating: 4.9, reviews: 876,
      includes: ['Bridal makeup', 'Hair styling', 'Mehendi application', 'Manicure & pedicure', 'Facial & cleanup', 'Draping assistance'],
    },
  ],
  addOns: [
    { name: 'Hair Spa',        price: '₹899',   icon: '💆' },
    { name: 'Nail Art',        price: '₹499',   icon: '💅' },
    { name: 'Eyebrow Threading', price: '₹99', icon: '🪡' },
    { name: 'Lip Wax',         price: '₹79',    icon: '💋' },
  ],
  professionals: [
    { name: 'Priya Singh',   experience: '6 yrs', rating: 4.9, jobs: 678, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#e91e8c,#f48fb1)' },
    { name: 'Neha Sharma',   experience: '5 yrs', rating: 4.8, jobs: 512, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#7b3fa0,#ce93d8)' },
    { name: 'Kavya Reddy',   experience: '4 yrs', rating: 4.9, jobs: 423, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#ef8354,#f5a623)' },
    { name: 'Divya Menon',   experience: '7 yrs', rating: 4.8, jobs: 734, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
  ],
  steps: [
    ['📱', 'Book Online',    'Choose your service, date and preferred time slot.'],
    ['💄', 'Pro Arrives',    'Certified beautician arrives with a fresh hygienic kit.'],
    ['🌸', 'Service Done',   'Enjoy professional salon treatment in your comfort zone.'],
    ['⭐', 'Rate & Pay',     'Pay after the session and share your experience.'],
  ],
  included: ['Certified female beauticians', 'Fresh single-use hygienic kits', 'Premium branded products', 'Digital invoice', 'On-time guarantee', 'Post-service skin tips'],
  reviews: [
    { name: 'Ritu Mehta',    stars: 5, location: 'Mumbai',    message: 'The facial was absolutely amazing. My skin felt so fresh and glowing. Will definitely book again!' },
    { name: 'Ananya Bose',   stars: 5, location: 'Kolkata',   message: 'Bridal package was perfect. The beautician was skilled and patient. Made my wedding day extra special.' },
    { name: 'Simran Kaur',   stars: 4, location: 'Delhi',     message: 'Good waxing service. Clean and hygienic. The beautician was professional and gentle.' },
    { name: 'Deepa Nair',    stars: 5, location: 'Bangalore', message: 'Hair spa was so relaxing. Better than my regular salon. Loved the convenience of home service!' },
  ],
  faqs: [
    { q: 'Are the products used safe for sensitive skin?', a: 'Yes. We use hypoallergenic, dermatologist-tested products. Please mention any allergies during booking.' },
    { q: 'Will the beautician bring all equipment?', a: 'Yes. All tools, products and hygienic kits are brought by the professional.' },
    { q: 'Can I request a specific beautician?', a: 'Yes. You can request your preferred professional when rebooking through the app.' },
    { q: 'What if I am not satisfied with the service?', a: 'Contact us within 24 hours and we will arrange a complimentary redo session.' },
  ],
}

export default function SalonWomenPage() { return <ServicePage service={data} /> }
