import { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function LoginPage() {
  const { login, loading, error: authError, isAuthenticated } = useContext(AuthContext)
  const [email, setEmail] = useState('demo@serviceflex.com')
  const [password, setPassword] = useState('demo@123')
  const [useOtp, setUseOtp] = useState(false)
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleEmailLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccessMessage('')

    try {
      await login(email, password)
      setSuccessMessage('Login successful! Redirecting...')
      setTimeout(() => {
        window.location.hash = '#/'
      }, 1500)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleOtpLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccessMessage('OTP feature coming soon. Try email login!')
  }

  if (isAuthenticated) {
    return (
      <div className="page-stack">
        <section className="card page-hero">
          <p className="badge">Already Logged In</p>
          <h1>You are authenticated</h1>
          <p>Ready to book services? Let's get started.</p>
          <a href="#/booking" className="btn btn-primary">
            Create Booking
          </a>
        </section>
      </div>
    )
  }

  return (
    <div className="page-stack">
      <section className="card auth-card">
        <div>
          <p className="badge">Account Access</p>
          <h1>Login to manage bookings and service history</h1>
          <p>
            Sign in with email or OTP to check technician status, invoices and
            previous service requests.
          </p>
          <div className="demo-creds">
            <strong>Demo Credentials:</strong>
            <p>Email: demo@serviceflex.com</p>
            <p>Password: demo@123</p>
          </div>
        </div>

        <div className="auth-forms">
          {/* Email/Password Form */}
          {!useOtp && (
            <form className="auth-form" onSubmit={handleEmailLogin}>
              {error && <div className="error-message">{error}</div>}
              {successMessage && (
                <div className="success-message">{successMessage}</div>
              )}

              <label>
                Email Address
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
              </label>

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setUseOtp(true)}
                disabled={loading}
              >
                Login with OTP instead
              </button>

              <p className="helper-text">
                New user? <a href="#/booking">Create your first booking</a>
              </p>
            </form>
          )}

          {/* OTP Form */}
          {useOtp && (
            <form className="auth-form" onSubmit={handleOtpLogin}>
              {error && <div className="error-message">{error}</div>}

              <label>
                Phone Number
                <input
                  type="tel"
                  placeholder="+91 90000 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  disabled={loading}
                />
              </label>

              <label>
                One-Time Password
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength="6"
                  disabled={loading}
                />
              </label>

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setUseOtp(false)}
                disabled={loading}
              >
                Back to email login
              </button>

              <p className="helper-text">
                OTP feature available in backend integration phase
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

export default LoginPage
