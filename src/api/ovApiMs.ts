import axios from 'axios'

const ovApiMs = axios.create({
  baseURL: import.meta.env.VITE_OV_API_MS_URL,
})

export { ovApiMs }
