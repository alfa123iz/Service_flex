import { apiCall } from './api'

export const serviceService = {
  async getServices() {
    return apiCall('/services')
  },
}
