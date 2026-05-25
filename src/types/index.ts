export type AuthMethod = 'email' | 'phone'

export interface User {
  id: string
  email?: string
  phone?: string
  name: string
}

export interface SignupStep {
  step: 1 | 2 | 3
  method: AuthMethod
}
