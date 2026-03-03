import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout')
}

// Projects API
export const projectsAPI = {
  getAll: () => api.get('/projects'),
  getBySlug: (slug) => api.get(`/projects/${slug}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`)
}

// Blog API
export const blogAPI = {
  getAll: () => api.get('/blog'),
  getAdminAll: () => api.get('/blog/all'),
  getBySlug: (slug) => api.get(`/blog/${slug}`),
  create: (data) => api.post('/blog', data),
  update: (id, data) => api.put(`/blog/${id}`, data),
  delete: (id) => api.delete(`/blog/${id}`)
}

// Messages API
export const messagesAPI = {
  getAll: () => api.get('/messages'),
  getOne: (id) => api.get(`/messages/${id}`),
  create: (data) => api.post('/messages', data),
  markAsRead: (id) => api.put(`/messages/${id}/read`),
  delete: (id) => api.delete(`/messages/${id}`)
}

// Subscribers API
export const subscribersAPI = {
  getAll: () => api.get('/subscribers'),
  subscribe: (email) => api.post('/subscribers', { email }),
  unsubscribe: (id) => api.delete(`/subscribers/${id}`)
}

// Testimonials API
export const testimonialsAPI = {
  getFeatured: () => api.get('/testimonials'),
  getAll: () => api.get('/testimonials/all'),
  create: (data) => api.post('/testimonials', data),
  update: (id, data) => api.put(`/testimonials/${id}`, data),
  delete: (id) => api.delete(`/testimonials/${id}`)
}

// Analytics API
export const analyticsAPI = {
  track: (data) => api.post('/analytics/track', data),
  getStats: () => api.get('/analytics')
}

// Settings API
export const settingsAPI = {
  getPublic: () => api.get('/settings/public'),
  get: () => api.get('/settings'),
  update: (data) => api.put('/settings', data),
  updateSocial: (data) => api.put('/settings/social', data),
  updateContact: (data) => api.put('/settings/contact', data),
  updateSeo: (data) => api.put('/settings/seo', data)
}

export default api
