import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldError } from './FieldError'
import { cn } from '@/lib/utils'

interface PasswordInputProps {
  id: string
  label: string
  placeholder?: string
  registration: UseFormRegisterReturn
  error?: string
  className?: string
}

export function PasswordInput({
  id,
  label,
  placeholder = '••••••••',
  registration,
  error,
  className,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className={className}>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative mt-2">
        <Input
          id={id}
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          aria-invalid={!!error}
          className={cn(error && 'border-electric-red/50')}
          {...registration}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-neon-blue"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      <FieldError message={error} />
    </div>
  )
}

