import axios from 'axios'

const api = axios.create({
  baseURL: 'https://localhost:7090'
})

// attach token if exists
api.interceptors.request.use((config) => {
  const raw = localStorage.getItem('user')
  if (raw) {
    try {
      const u = JSON.parse(raw)
      if (u?.token) {
        config.headers = config.headers || {}
        config.headers.Authorization = `Bearer ${u.token}`
      }
    } catch {}
  }
  return config
})

export default api