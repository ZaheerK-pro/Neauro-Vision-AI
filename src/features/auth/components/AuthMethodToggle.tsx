import { Mail, Phone } from 'lucide-react'
import type { AuthMethod } from '@/types'
import { cn } from '@/lib/utils'

interface AuthMethodToggleProps {
  method: AuthMethod
  onChange: (method: AuthMethod) => void
  disabled?: boolean
}

export function AuthMethodToggle({ method, onChange, disabled }: AuthMethodToggleProps) {
  return (
    <div
      role="group"
      aria-label="Authentication method"
      className="flex gap-2 rounded-lg border border-glass-border bg-void/80 p-1"
    >
      {(['email', 'phone'] as const).map((m) => (
        <button
          key={m}
          type="button"
          disabled={disabled}
          onClick={() => onChange(m)}
          aria-pressed={method === m}
          className={cn(
            'flex flex-1 items-center justify-center gap-2 rounded-md py-2 font-mono text-xs uppercase tracking-wider transition-all',
            method === m
              ? 'border border-neon-blue/30 bg-neon-blue/20 text-neon-blue'
              : 'text-white/40 hover:text-white/70',
            disabled && 'pointer-events-none opacity-50',
          )}
        >
          {m === 'email' ? <Mail className="h-3 w-3" aria-hidden /> : <Phone className="h-3 w-3" aria-hidden />}
          {m}
        </button>
      ))}
    </div>
  )
}


