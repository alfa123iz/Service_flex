import { useState, useContext } from 'react'
import { BookingContext } from '../context/BookingContext'
import { AuthContext } from '../context/AuthContext'

function BookingPage() {
  const { createBooking, loading, error: bookingError } = useContext(BookingContext)
  const { isAuthenticated, user } = useContext(AuthContext)
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    serviceType: '',
    date: '',
    timeSlot: '',
    address: '',
  })
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [availableSlots, setAvailableSlots] = useState([])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleDateChange = async (e) => {
    const date = e.target.value
    setFormData((prev) => ({ ...prev, date }))

    // Simulate fetching available slots
    if (date) {
      setAvailableSlots([
        '08:00 AM - 10:00 AM',
        '10:00 AM - 12:00 PM',
        '02:00 PM - 04:00 PM',
        '04:00 PM - 06:00 PM',
        '06:00 PM - 08:00 PM',
      ])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccessMessage('')

    // Validation
    if (!formData.serviceType || !formData.date || !formData.address) {
      setError('Please fill in all required fields')
      return
    }

    try {
      const booking = await createBooking(formData, user?.id || 'guest-user')
      setSuccessMessage(
        `Booking confirmed! Your booking ID: ${booking.id}. Technician: ${booking.technician.name}`
      )
      
      // Reset form
      setFormData({
        name: user?.name || '',
        phone: user?.phone || '',
        serviceType: '',
        date: '',
        timeSlot: '',
        address: '',
      })

      setTimeout(() => {
        if (isAuthenticated) {
          window.location.hash = '#/my-bookings'
        }
      }, 2500)
    } catch (err) {
      setError(err.message || 'Booking failed. Please try again.')
    }
  }

  return (
    <div className="page-stack">
      <section className="card page-hero">
        <p className="badge">Booking</p>
        <h1>Book a professional service in minutes</h1>
        <p>
          Select your preferred service category, choose a convenient date and time
          slot, and confirm your booking with our verified technicians.
        </p>
      </section>

      <section className="card form-card">
        {error && <div className="error-message">{error}</div>}
        {successMessage && <div className="success-message">{successMessage}</div>}
        {bookingError && <div className="error-message">{bookingError}</div>}

        <form className="grid-form" onSubmit={handleSubmit}>
          <label>
            Full Name *
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </label>

          <label>
            Mobile Number *
            <input
              type="tel"
              name="phone"
              placeholder="Enter your number"
              value={formData.phone}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </label>

          <label>
            Select Service *
            <select
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              required
              disabled={loading}
            >
              <option value="">Choose a category</option>
              <option value="Home Cleaning">Home Cleaning</option>
              <option value="AC Repair">AC Repair & Service</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Carpentry">Carpentry</option>
              <option value="Salon At Home">Salon At Home</option>
            </select>
          </label>

          <label>
            Preferred Date *
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleDateChange}
              required
              disabled={loading}
            />
          </label>

          {availableSlots.length > 0 && (
            <label>
              Time Slot
              <select
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="">Select preferred time</option>
                {availableSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="full-width">
            Service Address *
            <textarea
              name="address"
              rows="4"
              placeholder="House number, locality, landmark"
              value={formData.address}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </label>

          <div className="booking-note">
            <p>
              <strong>Note:</strong> Our technician will arrive within the selected
              time slot. You'll receive a confirmation SMS and in-app notification
              with technician details.
            </p>
          </div>

          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Confirming Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </section>

      {!isAuthenticated && (
        <section className="card">
          <p className="info-badge">
            💡 <strong>Tip:</strong> <a href="#/login">Login</a> to save bookings and
            access your booking history.
          </p>
        </section>
      )}
    </div>
  )
}

export default BookingPage
