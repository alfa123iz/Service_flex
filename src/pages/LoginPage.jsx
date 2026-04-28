import { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function LoginPage() {
  const { login, signup, loading, error: authError, isAuthenticated, logout } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [useOtp, setUseOtp] = useState(false)
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState('')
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
        window.location.hash = '#/dashboard'
      }, 800)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    setSuccessMessage('')
    if (!name || !email || !password) {
      setError('Please provide name, email and password')
      return
    }
    try {
      await signup(email, password, name, phone)
      setSuccessMessage('Account created! Redirecting...')
      setTimeout(() => { window.location.hash = '#/dashboard' }, 800)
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
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <a href="#/booking" className="btn btn-primary">Create Booking</a>
            <button className="btn btn-secondary" onClick={async () => { await logout(); window.location.hash = '#/login' }}>
              Logout
            </button>
          </div>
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
            <strong>Demo Credentials (optional)</strong>
            <p>Choose role and click <em>Fill Demo</em> to autofill example credentials.</p>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <label style={{ marginRight: '0.5rem' }}>Role:
                <select value={role} onChange={(e) => setRole(e.target.value)} style={{ marginLeft: '0.4rem' }}>
                  <option value="user">User</option>
                  <option value="technician">Technician</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
              <button type="button" className="btn ghost" onClick={() => {
                if (role === 'admin') { setEmail('admin@serviceflex.com'); setPassword('admin@123') }
                else if (role === 'technician') { setEmail('tech@serviceflex.com'); setPassword('tech@123') }
                else { setEmail('demo@serviceflex.com'); setPassword('demo@123') }
              }}>Fill Demo</button>
            </div>
          </div>
        </div>

        <div className="auth-forms">
          {/* Email/Password Form */}
          {!useOtp && (
            <form className="auth-form" onSubmit={isSignup ? handleSignup : handleEmailLogin}>
              {error && <div className="error-message">{error}</div>}
              {successMessage && (
                <div className="success-message">{successMessage}</div>
              )}

              {isSignup && (
                <label>
                  Full Name
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    disabled={loading}
                  />
                </label>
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

              {isSignup && (
                <label>
                  Phone
                  <input
                    type="tel"
                    placeholder="90000 12345"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={loading}
                  />
                </label>
              )}

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Processing...' : isSignup ? 'Create Account' : 'Login'}
              </button>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setUseOtp(true)}
                  disabled={loading}
                >
                  Login with OTP instead
                </button>

                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setIsSignup(!isSignup)}
                  disabled={loading}
                >
                  {isSignup ? 'Back to login' : 'Create account'}
                </button>
              </div>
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
