import ServicePage from './ServicePage'

const data = {
  badge: 'Salon for Men',
  icon: '💈',
  heroBg: 'linear-gradient(135deg,#ede7f6 0%,#fff 100%)',
  title: 'Premium grooming services for men at home',
  subtitle: 'Expert barbers and groomers at your doorstep. Fresh blades, hygienic kits, zero waiting time.',
  pills: ['✂️ Expert Barbers', '🪒 Fresh Blades', '⏰ Zero Wait Time', '🧴 Premium Products'],
  heroStats: [
    { value: '35K+', label: 'Grooming sessions' },
    { value: '4.8★', label: 'Avg rating' },
    { value: '0 min', label: 'Waiting time' },
  ],
  packages: [
    {
      title: 'Haircut & Styling', tag: 'Most Popular', tagColor: '#5e35b1',
      price: '₹299', originalPrice: '₹499', duration: '30–45 min', rating: 4.8, reviews: 8231,
      includes: ['Haircut (any style)', 'Hair wash', 'Blow dry & styling', 'Neck shave', 'Hair serum application'],
    },
    {
      title: 'Beard Grooming', tag: 'Trending', tagColor: '#ef8354',
      price: '₹199', originalPrice: '₹349', duration: '20–30 min', rating: 4.7, reviews: 5109,
      includes: ['Beard trim & shape', 'Hot towel treatment', 'Razor shave', 'Beard oil massage', 'Moisturizer application'],
    },
    {
      title: 'Groom Package', tag: 'Complete', tagColor: '#136f63',
      price: '₹1,499', originalPrice: '₹2,199', duration: '2–3 hrs', rating: 4.9, reviews: 1243,
      includes: ['Haircut & styling', 'Beard grooming', 'Facial for men', 'Manicure', 'Head massage', 'Detan face pack'],
    },
  ],
  addOns: [
    { name: 'Head Massage',   price: '₹199', icon: '🧠' },
    { name: 'Face Detan',     price: '₹299', icon: '✨' },
    { name: 'Hair Colour',    price: '₹599', icon: '🎨' },
    { name: 'Ear Cleaning',   price: '₹99',  icon: '👂' },
  ],
  professionals: [
    { name: 'Arjun Sharma',  experience: '8 yrs', rating: 4.9, jobs: 892, badge: '⭐ Top Rated',  avatarBg: 'linear-gradient(135deg,#5e35b1,#9575cd)' },
    { name: 'Karan Malhotra',experience: '5 yrs', rating: 4.8, jobs: 567, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#136f63,#26a58f)' },
    { name: 'Rohit Yadav',   experience: '6 yrs', rating: 4.7, jobs: 634, badge: '🔥 Popular',    avatarBg: 'linear-gradient(135deg,#ef8354,#f5a623)' },
    { name: 'Nikhil Gupta',  experience: '4 yrs', rating: 4.8, jobs: 412, badge: '✅ Verified',   avatarBg: 'linear-gradient(135deg,#1565c0,#42a5f5)' },
  ],
  steps: [
    ['📱', 'Book Online',   'Select service, date and time. Takes under 2 minutes.'],
    ['✂️', 'Pro Arrives',   'Expert barber arrives with fresh blades and hygienic kit.'],
    ['💈', 'Get Groomed',   'Enjoy professional grooming in your own space.'],
    ['⭐', 'Rate & Pay',    'Pay after the session and rate your experience.'],
  ],
  included: ['Expert certified barbers', 'Fresh single-use blades', 'Premium grooming products', 'Digital invoice', 'On-time guarantee', 'Hygienic disposable kit'],
  reviews: [
    { name: 'Rahul Verma',   stars: 5, location: 'Delhi',     message: 'Best haircut I have had in years. The barber was skilled and understood exactly what I wanted. Will rebook!' },
    { name: 'Aditya Kumar',  stars: 5, location: 'Mumbai',    message: 'Beard grooming was on point. Hot towel treatment was so relaxing. Much better than going to a salon.' },
    { name: 'Sanjay Mehta',  stars: 4, location: 'Pune',      message: 'Good service. The groom package was worth it. Facial for men was a nice addition.' },
    { name: 'Vikram Nair',   stars: 5, location: 'Bangalore', message: 'Convenient and professional. The barber arrived on time and did an excellent job. Highly recommend!' },
  ],
  faqs: [
    { q: 'Do you use fresh blades for every customer?', a: 'Yes. We use brand new, single-use blades for every booking to ensure complete hygiene.' },
    { q: 'Can I show a reference photo for my haircut?', a: 'Absolutely. You can share a reference photo with the barber when they arrive.' },
    { q: 'What hair types do you cater to?', a: 'Our barbers are trained for all hair types — straight, wavy, curly and coily.' },
    { q: 'Is the groom package available for events?', a: 'Yes. We offer special event grooming packages for weddings, parties and corporate events.' },
  ],
}

export default function SalonMenPage() { return <ServicePage service={data} /> }
