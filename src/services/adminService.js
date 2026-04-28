import { apiCall } from './api'

export const adminService = {
  async getAdminBookings() {
    return apiCall('/admin/bookings')
  },

  async getAdminServices() {
    return apiCall('/admin/services')
  },
}
