import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { adminService } from '../services/adminService'

function AdminDashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const [bookings, setBookings] = useState([])
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchAdminData = async () => {
      if (!isAuthenticated || user.role !== 'admin') {
        setLoading(false)
        return
      }
      try {
        const bookingResult = await adminService.getAdminBookings()
        const servicesResult = await adminService.getAdminServices()
        setBookings(bookingResult.bookings || [])
        setServices(servicesResult.services || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAdminData()
  }, [isAuthenticated, user])

  if (!isAuthenticated) {
    return (
      <section className="page-stack card">
        <h1>Admin access required</h1>
        <p>Please log in with an admin account to view the dashboard.</p>
        <a href="#/login" className="btn btn-primary">Go to Login</a>
      </section>
    )
  }

  if (user.role !== 'admin') {
    return (
      <section className="page-stack card">
        <h1>Access denied</h1>
        <p>This page is only available to admin users.</p>
      </section>
    )
  }

  return (
    <div className="page-stack">
      <section className="card admin-hero">
        <p className="badge">Admin Dashboard</p>
        <h1>Welcome back, {user.name}</h1>
        <p>Manage bookings, services, and platform activity from this console.</p>
      </section>

      {loading && <div className="card">Loading admin data...</div>}
      {error && <div className="card error-message">{error}</div>}

      <section className="card admin-summary">
        <h2>Service Catalog</h2>
        <div className="service-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <strong>₹{service.price}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="card admin-bookings">
        <h2>Recent Bookings</h2>
        {bookings.length === 0 ? (
          <p>No bookings found yet.</p>
        ) : (
          <div className="bookings-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User Name</th>
                  <th>Service</th>
                  <th>Technician</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.name}</td>
                    <td>{booking.service_name || booking.service_code || booking.service_type}</td>
                    <td>{booking.technician_name || booking.technician_id || '-'}</td>
                    <td>{booking.date}</td>
                    <td>{booking.status}</td>
                    <td>₹{booking.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default AdminDashboardPage
