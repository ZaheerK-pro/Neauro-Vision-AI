import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'https://api.neaurovision.ai'

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('neauro_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
