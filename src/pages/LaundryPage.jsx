import ServicePage from './ServicePage'

const data = {
  badge: 'Laundry Services',
  icon: '🧺',
  heroBg: 'linear-gradient(135deg,#e0f7fa 0%,#fff 100%)',
  title: 'Doorstep laundry and dry cleaning service',
  subtitle: 'Free pickup and delivery. Professional washing, ironing and dry cleaning for all garments.',
  pills: ['🚗 Free Pickup & Delivery', '👔 Dry Cleaning', '♨️ Steam Ironing', '📦 24hr Turnaround'],
  heroStats: [
    { value: '25K+', label: 'Orders completed' },
    { value: '4.7★', label: 'Avg rating' },
    { value: '24hr', label: 'Turnaround' },
  ],
  packages: [
    {
      title: 'Wash & Fold', tag: 'Most Popular', tagColor: '#00838f',
      price: '₹599', originalPrice: '₹899', duration: '24 hrs', rating: 4.7, reviews: 4231,
      includes: ['Machine wash', 'Fabric softener', 'Fold & pack', 'Free pickup', 'Free delivery', 'Up to 5 kg'],
    },
    {
      title: 'Wash & Iron', tag: 'Best Value', tagColor: '#ef8354',
      price: '₹899', originalPrice: '₹1,299', duration: '24–48 hrs', rating: 4.8, reviews: 3109,
      includes: ['Machine wash', 'Steam ironing', 'Hanger packing', 'Free pickup', 'Free delivery', 'Up to 5 kg'],
    },
    {
      title: 'Dry Cleaning', tag: 'Premium', tagColor: '#7b3fa0',
      price: '₹1,499', originalPrice: '₹1,999', duration: '48–72 hrs', rating: 4.9, reviews: 1543,
      includes: ['Dry clean process', 'Stain treatment', 'Steam press', 'Garment bag packing', 'Free pickup & delivery', 'Up to 5 pieces'],
    },
  ],
  addOns: [
    { name: 'Stain Removal',   price: '₹99/item',  icon: '🧪' },
    { name: 'Shoe Cleaning',   price: '₹199/pair', icon: '👟' },
    { name: 'Curtain Wash',    price: '₹499',      icon: '🪟' },
    { name: 'Blanket Wash',    price: '₹399',      icon: '🛏️' },
  ],
  professionals: [
    { name: 'Laundry Team A', experience: '5 yrs', rating: 4.8, jobs: 1243, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#00838f,#4dd0e1)' },
    { name: 'Laundry Team B', experience: '4 yrs', rating: 4.7, jobs: 987,  badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Laundry Team C', experience: '6 yrs', rating: 4.9, jobs: 1567, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#7b3fa0,#a855f7)' },
    { name: 'Laundry Team D', experience: '3 yrs', rating: 4.6, jobs: 654,  badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#ef8354,#f5a623)' },
  ],
  steps: [
    ['📱', 'Book Online',    'Schedule a pickup time that suits you.'],
    ['🚗', 'Free Pickup',    'We collect your clothes from your doorstep.'],
    ['🧺', 'Cleaned & Packed','Professionally washed, ironed and packed.'],
    ['📦', 'Free Delivery',  'Clothes delivered back within the promised time.'],
  ],
  included: ['Free pickup and delivery', 'Fabric-safe detergents', 'Garment-by-garment care', 'Digital invoice', 'On-time delivery guarantee', 'Damage protection'],
  reviews: [
    { name: 'Pooja Sharma',  stars: 5, location: 'Mumbai',    message: 'Clothes came back perfectly clean and ironed. The pickup and delivery was on time. Will use every week!' },
    { name: 'Rahul Gupta',   stars: 4, location: 'Delhi',     message: 'Good service. Dry cleaning was excellent. Minor delay in delivery but quality was top notch.' },
    { name: 'Anita Nair',    stars: 5, location: 'Bangalore', message: 'Curtain washing was done beautifully. They look brand new. Very happy with the service!' },
    { name: 'Sanjay Mehta',  stars: 5, location: 'Pune',      message: 'Blanket wash was perfect. Fresh and fluffy. The packaging was also very neat. Highly recommend!' },
  ],
  faqs: [
    { q: 'What is the minimum order value?', a: 'Minimum order is ₹299. Free pickup and delivery on all orders above ₹499.' },
    { q: 'How do you handle delicate fabrics?', a: 'We sort garments by fabric type and use appropriate washing methods for silk, wool and delicate items.' },
    { q: 'What if a garment is damaged?', a: 'We have a damage protection policy. In rare cases of damage, we compensate up to the garment value.' },
    { q: 'Can I track my order?', a: 'Yes. You will receive SMS updates at every stage — pickup, washing, ironing and delivery.' },
  ],
}

export default function LaundryPage() { return <ServicePage service={data} /> }
