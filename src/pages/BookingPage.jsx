import { useEffect, useState, useContext } from 'react'
import { BookingContext } from '../context/BookingContext'
import { AuthContext } from '../context/AuthContext'
import { serviceService } from '../services/serviceService'

function BookingPage() {
  const { createBooking, getAvailableSlots, loading, error: bookingError } = useContext(BookingContext)
  const { isAuthenticated, user } = useContext(AuthContext)

  const [services, setServices] = useState([])
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    serviceId: '',
    date: '',
    timeSlot: '',
    address: '',
  })
  const [availableSlots, setAvailableSlots] = useState([])
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await serviceService.getServices()
        setServices(data.services || [])
      } catch (err) {
        console.error('Failed to load services', err)
      }
    }
    loadServices()
    // if URL has serviceId query in hash, preselect it
    try {
      const raw = window.location.hash.replace('#', '') || ''
      const query = raw.split('?')[1] || ''
      const params = new URLSearchParams(query)
      const sid = params.get('serviceId')
      if (sid) {
        setFormData((prev) => ({ ...prev, serviceId: String(sid) }))
      }
    } catch (e) {
      // ignore
    }
  }, [])

  const handleChange = async (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError('')

    if (name === 'serviceId' && value && formData.date) {
      await loadAvailableSlots(value, formData.date)
    }
  }

  const handleDateChange = async (e) => {
    const date = e.target.value
    setFormData((prev) => ({ ...prev, date }))
    setAvailableSlots([])
    if (formData.serviceId && date) {
      await loadAvailableSlots(formData.serviceId, date)
    }
  }

  const loadAvailableSlots = async (serviceId, date) => {
    try {
      const slots = await getAvailableSlots(date, serviceId)
      setAvailableSlots(slots || [])
    } catch (err) {
      setError(err.message || 'Unable to load available slots')
      setAvailableSlots([])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccessMessage('')

    if (!formData.serviceId || !formData.date || !formData.address) {
      setError('Please fill in all required fields')
      return
    }

    try {
      const booking = await createBooking(formData)
      setSuccessMessage(
        `Booking confirmed! Your booking ID: ${booking.id}. Technician: ${booking.technician_name || 'assigned soon'}`
      )
      setFormData({
        name: user?.name || '',
        phone: user?.phone || '',
        serviceId: '',
        date: '',
        timeSlot: '',
        address: '',
      })
      setAvailableSlots([])

      setTimeout(() => {
        if (isAuthenticated) {
          window.location.hash = '#/booking'
        }
      }, 1500)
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
          Select your preferred service, choose a date and slot, and confirm your booking.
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
              name="serviceId"
              value={formData.serviceId}
              onChange={handleChange}
              required
              disabled={loading}
            >
              <option value="">Choose a service</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name} — ₹{service.price}
                </option>
              ))}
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
              <strong>Note:</strong> Your preferred slot will be fetched from the backend.
              You will receive technician details once your booking is confirmed.
            </p>
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Confirming Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </section>

      {!isAuthenticated && (
        <section className="card">
          <p className="info-badge">
            💡 <strong>Tip:</strong> <a href="#/login">Login</a> to save bookings and access your booking history.
          </p>
        </section>
      )}
    </div>
  )
}

export default BookingPage
