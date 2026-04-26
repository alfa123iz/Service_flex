const router = require('express').Router()
const Booking = require('../models/Booking')
const authMiddleware = require('../middleware/auth')

const TECHNICIANS = {
  'Home Cleaning': [
    { id: 'tech-001', name: 'Ravi Kumar',    rating: 4.8, reviews: 156 },
    { id: 'tech-002', name: 'Priya Singh',   rating: 4.9, reviews: 203 },
  ],
  'AC Repair': [
    { id: 'tech-003', name: 'Aman Patel',    rating: 4.7, reviews: 98  },
    { id: 'tech-004', name: 'Vikram Sharma', rating: 4.6, reviews: 142 },
  ],
  Plumbing:   [{ id: 'tech-005', name: 'Rahul Verma',  rating: 4.8, reviews: 167 }],
  Carpentry:  [{ id: 'tech-006', name: 'Suresh Kumar', rating: 4.9, reviews: 121 }],
}

const SERVICE_PRICES = {
  'Home Cleaning': 2799,
  'AC Repair': 1499,
  Plumbing: 999,
  Carpentry: 1299,
  'Salon At Home': 799,
}

const assignTechnician = (serviceType) => {
  const list = TECHNICIANS[serviceType] || TECHNICIANS['Home Cleaning']
  return list[Math.floor(Math.random() * list.length)]
}

const AVAILABLE_SLOTS = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
]

// GET /api/bookings/available-slots?date=&service=
router.get('/available-slots', async (_req, res) => {
  res.json({ slots: AVAILABLE_SLOTS })
})

// POST /api/bookings
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { serviceType, date, timeSlot, address, name, phone } = req.body
    if (!serviceType || !date || !address || !name || !phone) {
      return res.status(400).json({ message: 'Missing required booking fields' })
    }

    const booking = await Booking.create({
      userId: req.user._id,
      name,
      phone,
      serviceType,
      date,
      timeSlot,
      address,
      amount: SERVICE_PRICES[serviceType] || 999,
      technician: assignTechnician(serviceType),
    })

    res.status(201).json(booking)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/bookings  (user's own bookings)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).sort({ createdAt: -1 })
    res.json(bookings)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/bookings/:id
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user._id })
    if (!booking) return res.status(404).json({ message: 'Booking not found' })
    res.json(booking)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PATCH /api/bookings/:id  (cancel)
router.patch('/:id', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user._id })
    if (!booking) return res.status(404).json({ message: 'Booking not found' })
    if (booking.status === 'completed') {
      return res.status(400).json({ message: 'Cannot cancel completed bookings' })
    }

    booking.status = 'cancelled'
    booking.paymentStatus = 'refunded'
    await booking.save()
    res.json(booking)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PATCH /api/bookings/:id/reschedule
router.patch('/:id/reschedule', authMiddleware, async (req, res) => {
  try {
    const { date, timeSlot } = req.body
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user._id })
    if (!booking) return res.status(404).json({ message: 'Booking not found' })

    booking.date = date
    booking.timeSlot = timeSlot
    booking.status = 'rescheduled'
    await booking.save()
    res.json(booking)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/bookings/:id/review
router.post('/:id/review', authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user._id })
    if (!booking) return res.status(404).json({ message: 'Booking not found' })

    booking.review = { rating, comment, submittedAt: new Date() }
    await booking.save()
    res.json(booking)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
