import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { AuthMethod } from '@/types'
import { createSignupStep1Schema, type SignupStep1Data } from '@/features/auth/schemas'
import { AuthMethodToggle } from './AuthMethodToggle'
import { FieldError } from './FieldError'

interface SignupStep1FieldsProps {
  method: AuthMethod
  onMethodChange: (method: AuthMethod) => void
  onComplete: (data: SignupStep1Data) => void
}

export function SignupStep1Fields({
  method,
  onMethodChange,
  onComplete,
}: SignupStep1FieldsProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupStep1Data>({
    resolver: zodResolver(createSignupStep1Schema(method)),
    defaultValues: { name: '', identifier: '' },
  })

  return (
    <form onSubmit={handleSubmit(onComplete)} className="space-y-5">
      <AuthMethodToggle
        method={method}
        onChange={onMethodChange}
        disabled={isSubmitting}
      />
      <div>
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          autoComplete="name"
          placeholder="Alex Neural"
          className="mt-2"
          aria-invalid={!!errors.name}
          {...register('name')}
        />
        <FieldError message={errors.name?.message} />
      </div>
      <div>
        <Label htmlFor="identifier">
          {method === 'email' ? 'Email Address' : 'Phone Number'}
        </Label>
        <Input
          id="identifier"
          type={method === 'email' ? 'email' : 'tel'}
          autoComplete={method === 'email' ? 'email' : 'tel'}
          placeholder={method === 'email' ? 'neural@vision.ai' : '+1 555 000 0000'}
          className="mt-2"
          aria-invalid={!!errors.identifier}
          {...register('identifier')}
        />
        <FieldError message={errors.identifier?.message} />
      </div>
      <Button type="submit" className="w-full">
        Continue →
      </Button>
    </form>
  )
}
