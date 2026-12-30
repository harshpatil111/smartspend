import axios from 'axios'

// Backend API URL
const BASE_URL = import.meta.env.PROD
  ? import.meta.env.VITE_API_URL
  : 'http://localhost:8000'

if (!BASE_URL) {
  throw new Error('VITE_API_URL is missing')
}

// Remove trailing slash if present
const API_URL = BASE_URL.replace(/\/+$/, '')

// Create Axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

// Add access token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Handle expired access token
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/api/users/login/') &&
      !originalRequest.url?.includes('/api/users/token/refresh/')
    ) {
      const refreshToken = localStorage.getItem('refresh_token')

      if (!refreshToken) {
        localStorage.removeItem('access_token')
        window.location.href = '/login'
        return Promise.reject(error)
      }

      originalRequest._retry = true

      try {
        const response = await axios.post(
          `${API_URL}/api/users/token/refresh/`,
          { refresh: refreshToken },
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )

        const { access } = response.data

        localStorage.setItem('access_token', access)

        api.defaults.headers.common['Authorization'] = `Bearer ${access}`

        originalRequest.headers.Authorization = `Bearer ${access}`

        return api(originalRequest)

      } catch (refreshError) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')

        window.location.href = '/login'

        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api