import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/app/store/useAuthStore'
import type { AuthMethod } from '@/types'
import { createLoginSchema, type LoginFormData } from '@/features/auth/schemas'
import { FieldError } from './FieldError'
import { PasswordInput } from './PasswordInput'

interface LoginFormFieldsProps {
  method: AuthMethod
  onForgot: () => void
  submitError: string | null
  setSubmitError: (msg: string | null) => void
}

export function LoginFormFields({
  method,
  onForgot,
  submitError,
  setSubmitError,
}: LoginFormFieldsProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const setUser = useAuthStore((s) => s.setUser)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(createLoginSchema(method)),
    defaultValues: { remember: false, identifier: '', password: '' },
  })

  const onSubmit = async (data: LoginFormData) => {
    setSubmitError(null)
    try {
      await new Promise((r) => setTimeout(r, 700))
      const displayName =
        method === 'email'
          ? data.identifier.split('@')[0] || 'Neural User'
          : 'Neural User'
      setUser(
        {
          id: crypto.randomUUID(),
          name: displayName,
          ...(method === 'email' ? { email: data.identifier } : { phone: data.identifier }),
        },
        data.remember,
      )
      const redirectTo =
        (location.state as { from?: string } | null)?.from ?? ROUTES.dashboard
      navigate(redirectTo, { replace: true })
    } catch {
      setSubmitError('Connection failed. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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

      <PasswordInput
        id="password"
        label="Password"
        registration={register('password')}
        error={errors.password?.message}
      />

      <div className="flex items-center justify-between gap-4">
        <label className="flex cursor-pointer items-center gap-2">
          <Controller
            name="remember"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="remember"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
            )}
          />
          <span className="font-body text-sm text-white/60">Remember me</span>
        </label>
        <button
          type="button"
          onClick={onForgot}
          className="font-mono text-xs text-neon-blue hover:underline"
        >
          Forgot password?
        </button>
      </div>

      {submitError && (
        <p className="rounded-lg border border-electric-red/30 bg-electric-red/10 px-3 py-2 text-center font-body text-sm text-electric-red">
          {submitError}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Syncing...' : 'Access Neural Core'}
      </Button>

      <p className="text-center font-body text-sm text-white/50">
        No neural link?{' '}
        <Link to={ROUTES.signup} className="text-neon-blue hover:underline">
          Initialize account
        </Link>
      </p>
    </form>
  )
}
