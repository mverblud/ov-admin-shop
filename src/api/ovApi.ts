import axios from 'axios'

const ovApi = axios.create({
  baseURL: import.meta.env.VITE_OV_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

ovApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export { ovApi }
