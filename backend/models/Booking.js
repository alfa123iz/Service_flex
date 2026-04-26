const mongoose = require('mongoose')

const technicianSchema = new mongoose.Schema({
  id:     String,
  name:   String,
  rating: Number,
  reviews: Number,
}, { _id: false })

const reviewSchema = new mongoose.Schema({
  rating:      { type: Number, min: 1, max: 5 },
  comment:     String,
  submittedAt: { type: Date, default: Date.now },
}, { _id: false })

const bookingSchema = new mongoose.Schema({
  userId:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:          { type: String, required: true },
  phone:         { type: String, required: true },
  serviceType:   { type: String, required: true },
  date:          { type: String, required: true },
  timeSlot:      { type: String },
  address:       { type: String, required: true },
  amount:        { type: Number, default: 0 },
  status:        { type: String, enum: ['confirmed','completed','cancelled','rescheduled'], default: 'confirmed' },
  paymentStatus: { type: String, enum: ['pending','paid','refunded'], default: 'pending' },
  technician:    technicianSchema,
  review:        reviewSchema,
}, { timestamps: true })

module.exports = mongoose.model('Booking', bookingSchema)
