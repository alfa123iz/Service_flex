import { apiCall } from './api'

export const bookingService = {
  async createBooking(bookingData, _userId) {
    return apiCall('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    })
  },

  async getUserBookings() {
    return apiCall('/bookings')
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
      body: JSON.stringify({ date: newDate, timeSlot: newTimeSlot }),
    })
  },

  async getAvailableSlots(date, serviceType) {
    const data = await apiCall(`/bookings/available-slots?date=${date}&service=${serviceType}`)
    return data.slots
  },

  async submitReview(bookingId, rating, comment) {
    return apiCall(`/bookings/${bookingId}/review`, {
      method: 'POST',
      body: JSON.stringify({ rating, comment }),
    })
  },
}
