import { useRef, useCallback, type KeyboardEvent, type ClipboardEvent } from 'react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const OTP_LENGTH = 6

interface OtpInputProps {
  value: string[]
  onChange: (next: string[]) => void
  onComplete?: (code: string) => void
  disabled?: boolean
  error?: string
}

export function OtpInput({ value, onChange, onComplete, disabled, error }: OtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  const focusAt = (index: number) => {
    inputsRef.current[index]?.focus()
  }

  const applyDigits = useCallback(
    (startIndex: number, digits: string) => {
      const clean = digits.replace(/\D/g, '').slice(0, OTP_LENGTH - startIndex)
      if (!clean) return

      const next = [...value]
      for (let i = 0; i < clean.length; i++) {
        next[startIndex + i] = clean[i] ?? ''
      }
      onChange(next)

      const nextFocus = Math.min(startIndex + clean.length, OTP_LENGTH - 1)
      focusAt(nextFocus)

      const code = next.join('')
      if (code.length === OTP_LENGTH) onComplete?.(code)
    },
    [value, onChange, onComplete],
  )

  const handleChange = (index: number, raw: string) => {
    if (raw.length > 1) {
      applyDigits(index, raw)
      return
    }
    if (raw && !/^\d$/.test(raw)) return

    const next = [...value]
    next[index] = raw
    onChange(next)

    if (raw && index < OTP_LENGTH - 1) focusAt(index + 1)

    const code = next.join('')
    if (code.length === OTP_LENGTH) onComplete?.(code)
  }

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      focusAt(index - 1)
    }
    if (e.key === 'ArrowLeft' && index > 0) focusAt(index - 1)
    if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) focusAt(index + 1)
  }

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text')
    const start = Number((e.target as HTMLInputElement).dataset.index ?? 0)
    applyDigits(start, pasted)
  }

  return (
    <div>
      <div className="flex justify-center gap-2 sm:gap-3">
        {value.map((digit, i) => (
          <Input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el
            }}
            data-index={i}
            value={digit}
            disabled={disabled}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            className={cn(
              'h-14 w-11 text-center font-mono text-xl sm:w-12',
              error && 'border-electric-red/50',
            )}
            maxLength={6}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            aria-label={`Digit ${i + 1} of ${OTP_LENGTH}`}
          />
        ))}
      </div>
      {error && (
        <p className="mt-3 text-center font-body text-sm text-electric-red" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
