/**
 * API Configuration and Utilities
 * Switch between MOCK_MODE and real backend APIs by toggling MOCK_MODE
 * 
 * MOCK_MODE = true: Uses mock data and simulated delays
 * MOCK_MODE = false: Routes requests to real backend API
 */

export const API_CONFIG = {
  MOCK_MODE: false,
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  MOCK_DELAY: 800,
}

/**
 * Make HTTP request with automatic mock/real switching
 * @param {string} endpoint - API endpoint path
 * @param {object} options - fetch options (method, body, headers)
 * @returns {Promise<object>} JSON response
 */
export async function apiCall(endpoint, options = {}) {
  const url = API_CONFIG.BASE_URL + endpoint
  const token = localStorage.getItem('serviceflex_token')

  const fullOptions = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  }

  try {
    const response = await fetch(url, fullOptions)
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || `API Error: ${response.status}`)
    return data
  } catch (error) {
    console.error('API call failed:', error)
    throw error
  }
}

/**
 * Simulate async delay for mock mode
 */
export function simulateDelay(ms = API_CONFIG.MOCK_DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Generate unique ID for mock data
 */
export function generateId() {
  return Math.random().toString(36).substring(2, 11)
}
