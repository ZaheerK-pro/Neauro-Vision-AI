import { z } from 'zod'
import type { AuthMethod } from '@/types'

const PHONE_REGEX = /^\+?[\d\s\-().]{10,20}$/

export const passwordLoginSchema = z
  .string()
  .min(6, 'Password must be at least 6 characters')

export const passwordSignupSchema = z
  .string()
  .min(8, 'Minimum 8 characters')
  .regex(/[A-Z]/, 'Include at least one uppercase letter')
  .regex(/[a-z]/, 'Include at least one lowercase letter')
  .regex(/[0-9]/, 'Include at least one number')

export function identifierField(method: AuthMethod) {
  if (method === 'email') {
    return z
      .string()
      .min(1, 'Email is required')
      .email('Enter a valid email address')
  }
  return z
    .string()
    .min(1, 'Phone number is required')
    .regex(PHONE_REGEX, 'Enter a valid phone number (10+ digits)')
}

export function createLoginSchema(method: AuthMethod) {
  return z.object({
    identifier: identifierField(method),
    password: passwordLoginSchema,
    remember: z.boolean().optional(),
  })
}

export function createSignupStep1Schema(method: AuthMethod) {
  return z.object({
    name: z
      .string()
      .min(1, 'Name is required')
      .min(2, 'Name must be at least 2 characters')
      .max(80, 'Name is too long'),
    identifier: identifierField(method),
  })
}

export const signupStep3Schema = z
  .object({
    password: passwordSignupSchema,
    confirm: z.string().min(1, 'Please confirm your password'),
  })
  .refine((d) => d.password === d.confirm, {
    message: 'Passwords do not match',
    path: ['confirm'],
  })

export type LoginFormData = z.infer<ReturnType<typeof createLoginSchema>>
export type SignupStep1Data = z.infer<ReturnType<typeof createSignupStep1Schema>>
export type SignupStep3Data = z.infer<typeof signupStep3Schema>
