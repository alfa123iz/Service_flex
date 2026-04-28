import { useEffect, useState, useContext } from 'react'
import { useAuth } from '../context/AuthContext'
import { BookingContext } from '../context/BookingContext'

function UserDashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const { bookings, fetchUserBookings, cancelBooking, rescheduleBooking, loading } = useContext(BookingContext)
  const [rescheduleFor, setRescheduleFor] = useState(null)
  const [newDate, setNewDate] = useState('')
  const [newTime, setNewTime] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserBookings().catch((e) => setError(e.message || 'Failed to load bookings'))
    }
  }, [isAuthenticated])

  const handleCancel = async (id) => {
    setError(null)
    try {
      await cancelBooking(id)
      await fetchUserBookings()
    } catch (e) {
      setError(e.message || 'Cancel failed')
    }
  }

  const openReschedule = (b) => {
    setRescheduleFor(b.id)
    setNewDate(b.date || '')
    setNewTime(b.time_slot || '')
  }

  const submitReschedule = async (id) => {
    setError(null)
    try {
      await rescheduleBooking(id, newDate, newTime)
      setRescheduleFor(null)
      await fetchUserBookings()
    } catch (e) {
      setError(e.message || 'Reschedule failed')
    }
  }

  if (!isAuthenticated) {
    return (
      <section className="page-stack card">
        <h1>Dashboard</h1>
        <p>Please <a href="#/login">login</a> to view your bookings.</p>
      </section>
    )
  }

  return (
    <div className="page-stack">
      <section className="card page-hero">
        <p className="badge">My Account</p>
        <h1>Welcome back, {user?.name}</h1>
        <p>Track your bookings, reschedule or cancel services, and view technician details here.</p>
      </section>

      {error && <div className="card error-message">{error}</div>}

      <section className="card">
        <h2>Your Bookings</h2>
        {loading && <div>Loading...</div>}
        {!loading && bookings.length === 0 && <div>No bookings yet. Book a service to get started.</div>}
        {!loading && bookings.length > 0 && (
          <table className="table">
            <thead>
              <tr><th>ID</th><th>Service</th><th>Tech</th><th>Date</th><th>Time</th><th>Status</th><th>Amount</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{b.service_name || b.service_code || b.service_type}</td>
                  <td>{b.technician_name || '-'}</td>
                  <td>{b.date}</td>
                  <td>{b.time_slot}</td>
                  <td>{b.status}</td>
                  <td>₹{b.amount}</td>
                  <td>
                    {b.status !== 'completed' && b.status !== 'cancelled' && (
                      <button className="btn ghost small" onClick={() => handleCancel(b.id)}>Cancel</button>
                    )}
                    <button className="btn ghost small" onClick={() => openReschedule(b)} style={{ marginLeft: '0.4rem' }}>Reschedule</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {rescheduleFor && (
        <section className="card">
          <h3>Reschedule Booking #{rescheduleFor}</h3>
          <label>New Date <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} /></label>
          <label>New Time Slot <input value={newTime} onChange={(e) => setNewTime(e.target.value)} placeholder="10:00 AM - 12:00 PM"/></label>
          <div style={{ marginTop: '0.5rem' }}>
            <button className="btn" onClick={() => submitReschedule(rescheduleFor)}>Save</button>
            <button className="btn ghost" onClick={() => setRescheduleFor(null)} style={{ marginLeft: '0.5rem' }}>Cancel</button>
          </div>
        </section>
      )}
    </div>
  )
}

export default UserDashboardPage
