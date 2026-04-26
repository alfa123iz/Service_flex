import { apiCall } from './api'

export const authService = {
  async login(email, password) {
    const data = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    localStorage.setItem('serviceflex_token', data.token)
    localStorage.setItem('serviceflex_session', JSON.stringify({ user: data.user, token: data.token }))
    return data
  },

  async signup(email, password, name, phone) {
    const data = await apiCall('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, phone }),
    })
    localStorage.setItem('serviceflex_token', data.token)
    localStorage.setItem('serviceflex_session', JSON.stringify({ user: data.user, token: data.token }))
    return data
  },

  async logout() {
    localStorage.removeItem('serviceflex_token')
    localStorage.removeItem('serviceflex_session')
  },

  getCurrentSession() {
    const stored = localStorage.getItem('serviceflex_session')
    return stored ? JSON.parse(stored) : null
  },

  isAuthenticated() {
    return !!localStorage.getItem('serviceflex_token')
  },
}
