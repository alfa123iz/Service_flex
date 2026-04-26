# ServiceFlex Backend-Ready Service Layer

A production-ready mock service architecture designed for easy transition to real APIs.

## Architecture Overview

The service layer is built with **clean separation of concerns**:

```
┌─────────────────────────────────────────────┐
│         React Components (Pages)            │
│   (LoginPage, BookingPage, HomePage, etc.)  │
└──────────────────┬──────────────────────────┘
                   │ useContext()
┌──────────────────▼──────────────────────────┐
│  Context Layer (State Management)            │
│  (AuthContext, BookingContext)               │
└──────────────────┬──────────────────────────┘
                   │ calls methods
┌──────────────────▼──────────────────────────┐
│      Service Layer (Business Logic)          │
│  (authService, bookingService)               │
└──────────────────┬──────────────────────────┘
                   │ uses config
┌──────────────────▼──────────────────────────┐
│  API Layer (Mock ↔ Real Toggle)              │
│  (api.js with MOCK_MODE flag)                │
└─────────────────────────────────────────────┘
```

## File Structure

```
src/
├── services/
│   ├── api.js              # Core API config & utilities
│   ├── authService.js      # Authentication logic
│   └── bookingService.js   # Booking management logic
├── context/
│   ├── AuthContext.jsx     # Auth state management
│   └── BookingContext.jsx  # Booking state management
├── pages/
│   ├── LoginPage.jsx       # Uses AuthContext
│   ├── BookingPage.jsx     # Uses BookingContext
│   └── ... other pages
└── App.jsx                 # Wraps with AuthProvider & BookingProvider
```

## Key Features

### 1. Mock/Real API Toggle

In `src/services/api.js`:

```javascript
export const API_CONFIG = {
  MOCK_MODE: true,  // Set to false to use real backend
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  MOCK_DELAY: 800,  // Simulated network delay
}
```

**To switch to real API:**
1. Set `MOCK_MODE: false`
2. Implement actual `fetch()` calls in each service (see commented code)
3. Set backend URL in `.env` file: `REACT_APP_API_URL=http://your-api.com`

### 2. Mock Authentication Service

**File:** `src/services/authService.js`

**Demo Credentials:**
- Email: `demo@serviceflex.com`
- Password: `demo@123`

**Available Methods:**

```javascript
// Login with email/password
await authService.login(email, password)
// Returns: { user, token }

// Sign up new user
await authService.signup(email, password, name, phone)
// Returns: { user, token }

// Request OTP
await authService.requestOTP(phone)
// Returns: { otp, expiresIn, message }

// Verify OTP and login
await authService.verifyOTP(phone, otp)
// Returns: { user, token }

// Get current session
authService.getCurrentSession()
// Returns: { user, token, loginTime } or null

// Check if authenticated
authService.isAuthenticated()
// Returns: boolean

// Logout
await authService.logout()
```

### 3. Mock Booking Service

**File:** `src/services/bookingService.js`

**Available Methods:**

```javascript
// Create new booking
await bookingService.createBooking(bookingData, userId)
// bookingData: { serviceType, date, timeSlot, address, name, phone }
// Returns: { id, userId, status, technician, ... }

// Get user bookings
await bookingService.getUserBookings(userId)
// Returns: array of bookings

// Get single booking
await bookingService.getBooking(bookingId)
// Returns: booking object with all details

// Cancel booking
await bookingService.cancelBooking(bookingId)
// Returns: updated booking with status='cancelled'

// Reschedule booking
await bookingService.rescheduleBooking(bookingId, newDate, newTimeSlot)
// Returns: updated booking

// Get available slots
await bookingService.getAvailableSlots(date, serviceType)
// Returns: array of available time slots

// Submit review
await bookingService.submitReview(bookingId, rating, comment)
// Returns: updated booking with review
```

## Using Services in Components

### Example 1: Using Auth in LoginPage

```javascript
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function LoginPage() {
  const { login, loading, error, isAuthenticated } = useContext(AuthContext)

  const handleLogin = async (email, password) => {
    try {
      await login(email, password)
      // User is now logged in
    } catch (err) {
      console.error('Login failed:', err.message)
    }
  }

  return (
    <form onSubmit={handleLogin}>
      {/* form inputs */}
    </form>
  )
}
```

### Example 2: Using Booking in BookingPage

```javascript
import { useContext } from 'react'
import { BookingContext } from '../context/BookingContext'
import { AuthContext } from '../context/AuthContext'

function BookingPage() {
  const { createBooking, loading } = useContext(BookingContext)
  const { user } = useContext(AuthContext)

  const handleBooking = async (bookingData) => {
    try {
      const booking = await createBooking(bookingData, user.id)
      console.log('Booking confirmed:', booking.id)
    } catch (err) {
      console.error('Booking failed:', err.message)
    }
  }

  return (
    <form onSubmit={handleBooking}>
      {/* form inputs */}
    </form>
  )
}
```

## Transitioning to Real Backend

### Step 1: Implement Backend Endpoints

Your backend should provide these endpoints:

```
POST   /api/auth/login              - Email/password login
POST   /api/auth/signup             - Create new account
POST   /api/auth/otp-request        - Send OTP to phone
POST   /api/auth/otp-verify         - Verify OTP and login
POST   /api/auth/logout             - Logout user

POST   /api/bookings                - Create new booking
GET    /api/bookings?userId=...     - Get user's bookings
GET    /api/bookings/:id            - Get booking details
PATCH  /api/bookings/:id            - Update booking status
PATCH  /api/bookings/:id/reschedule - Reschedule booking
GET    /api/bookings/available-slots - Get available time slots
POST   /api/bookings/:id/review     - Submit booking review
```

### Step 2: Update Service Methods

Uncomment and implement the real API calls in `authService.js`:

```javascript
async login(email, password) {
  // BEFORE (remove this):
  // if (API_CONFIG.MOCK_MODE) {
  //   return this._mockLogin(email, password)
  // }

  // AFTER (uncomment this):
  const response = await apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  return response
}
```

### Step 3: Update API Config

Create `.env.local` file:

```
REACT_APP_API_URL=http://localhost:5000/api
```

Update `src/services/api.js`:

```javascript
export const API_CONFIG = {
  MOCK_MODE: false,  // Disable mock mode
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  MOCK_DELAY: 800,
}
```

### Step 4: Add Error Handling

The services already throw errors that bubble up to components:

```javascript
try {
  await authService.login(email, password)
} catch (error) {
  console.error('Login failed:', error.message)
  // Display error to user
}
```

## Mock Data Structure

### Mock User Object

```javascript
{
  id: 'user-001',
  email: 'demo@serviceflex.com',
  name: 'Demo User',
  phone: '+91 90000 12345'
  // password and token are NOT included in user object
}
```

### Mock Booking Object

```javascript
{
  id: 'booking_abc123',
  userId: 'user-001',
  serviceType: 'Home Cleaning',
  status: 'confirmed', // confirmed, completed, cancelled, rescheduled
  date: '2024-05-15',
  timeSlot: '10:00 AM - 12:00 PM',
  address: 'Apartment 42, Green Valley, Mumbai',
  amount: 2799,
  paymentStatus: 'pending', // pending, paid, refunded
  technician: {
    id: 'tech-001',
    name: 'Ravi Kumar',
    rating: 4.8,
    reviews: 156
  },
  createdAt: '2024-05-10T14:30:00Z',
  review: {
    rating: 5,
    comment: 'Great service!',
    submittedAt: '2024-05-15T11:30:00Z'
  }
}
```

## Security Considerations

⚠️ **Important:** This is a demo/project implementation. For production:

1. **Never store plain passwords** - Hash with bcrypt
2. **Use HTTP-only cookies** - Not localStorage for tokens
3. **Implement CSRF protection** - Add CSRF tokens
4. **Add rate limiting** - Prevent brute force attacks
5. **Use HTTPS only** - Encrypt all data in transit
6. **Validate on backend** - Never trust client-side validation
7. **Add authentication headers** - Include token in all requests

## Testing the Services

### Test Mock Login

```javascript
// In browser console:
import { authService } from './services/authService'

await authService.login('demo@serviceflex.com', 'demo@123')
// Returns: { user: {...}, token: '...' }
```

### Test Mock Booking

```javascript
// In browser console:
import { bookingService } from './services/bookingService'

const booking = await bookingService.createBooking({
  serviceType: 'Home Cleaning',
  date: '2024-05-20',
  timeSlot: '10:00 AM - 12:00 PM',
  address: '123 Main St',
  name: 'John Doe',
  phone: '+91 90000 12345'
}, 'user-001')

console.log(booking)
```

## Next Steps for Backend Integration

1. ✅ Mock services working - **DONE**
2. ⬜ Build backend with Node.js/Express (or framework of choice)
3. ⬜ Implement database (MongoDB, PostgreSQL, etc.)
4. ⬜ Create API endpoints matching service method signatures
5. ⬜ Add proper authentication (JWT, OAuth, etc.)
6. ⬜ Add payment gateway integration
7. ⬜ Deploy backend and update `REACT_APP_API_URL`
8. ⬜ Set `MOCK_MODE: false` in production

## Quick Reference

| Task | File | Method |
|------|------|--------|
| Login user | `AuthContext` | `login(email, password)` |
| Create booking | `BookingContext` | `createBooking(data, userId)` |
| Get bookings | `BookingContext` | `fetchUserBookings(userId)` |
| Cancel booking | `BookingContext` | `cancelBooking(bookingId)` |
| Switch to real API | `api.js` | Set `MOCK_MODE: false` |
| Add new service | `services/` | Create new service file |

## Questions?

The service layer is designed to be self-documenting. Each service method has:
- Clear parameter types
- Expected return values
- Inline comments explaining the flow
- Mock implementation for reference

For production, implement the same interface in your backend!
