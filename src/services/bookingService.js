import { apiCall } from './api'

export const bookingService = {
  async createBooking(bookingData) {
    return apiCall('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    })
  },

  async getUserBookings() {
    const data = await apiCall('/bookings')
    // backend may return either an array or an object { bookings: [...] }
    if (Array.isArray(data)) return data
    if (data && Array.isArray(data.bookings)) return data.bookings
    // fallback: return data as-is
    return data
  },

  async getBooking(bookingId) {
    return apiCall(`/bookings/${bookingId}`)
  },

  async cancelBooking(bookingId) {
    return apiCall(`/bookings/${bookingId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'cancelled' }),
    })
  },

  async rescheduleBooking(bookingId, newDate, newTimeSlot) {
    return apiCall(`/bookings/${bookingId}/reschedule`, {
      method: 'PATCH',
      body: JSON.stringify({ date: newDate, time_slot: newTimeSlot }),
    })
  },

  async getAvailableSlots(date, serviceId) {
    const params = new URLSearchParams({ date, serviceId })
    const data = await apiCall(`/bookings/available-slots?${params.toString()}`)
    return data.slots
  },

  async submitReview(bookingId, rating, comment) {
    return apiCall(`/bookings/${bookingId}/review`, {
      method: 'POST',
      body: JSON.stringify({ rating, comment }),
    })
  },
}
