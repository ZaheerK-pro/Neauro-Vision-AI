import { api } from './api'

export interface LoginPayload {
  identifier: string
  password: string
  method: 'email' | 'phone'
}

export interface SignupPayload {
  identifier: string
  password: string
  name: string
  method: 'email' | 'phone'
}

export const authService = {
  login: (payload: LoginPayload) => api.post('/auth/login', payload),
  signup: (payload: SignupPayload) => api.post('/auth/signup', payload),
  verifyOtp: (code: string, identifier: string) =>
    api.post('/auth/verify-otp', { code, identifier }),
  forgotPassword: (identifier: string) =>
    api.post('/auth/forgot-password', { identifier }),
}
