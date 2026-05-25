import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SignupStep1Fields } from './SignupStep1Fields'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/app/store/useAuthStore'
import type { AuthMethod } from '@/types'
import { signupStep3Schema, type SignupStep1Data, type SignupStep3Data } from '@/features/auth/schemas'
import { PasswordInput } from './PasswordInput'
import { OtpInput } from './OtpInput'

const STEP_LABELS = ['Identity', 'Verify', 'Secure'] as const
const OTP_RESEND_SECONDS = 30

function emptyOtp() {
  return ['', '', '', '', '', '']
}

export function SignupForm() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [method, setMethod] = useState<AuthMethod>('email')
  const [otp, setOtp] = useState(emptyOtp)
  const [otpError, setOtpError] = useState<string | null>(null)
  const [verifyingOtp, setVerifyingOtp] = useState(false)
  const [resendSeconds, setResendSeconds] = useState(OTP_RESEND_SECONDS)
  const [step1Data, setStep1Data] = useState<SignupStep1Data | null>(null)
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)

  const step3Form = useForm<SignupStep3Data>({
    resolver: zodResolver(signupStep3Schema),
    defaultValues: { password: '', confirm: '' },
  })

  useEffect(() => {
    if (step !== 2 || resendSeconds <= 0) return
    const t = setInterval(() => setResendSeconds((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [step, resendSeconds])

  const verifyOtp = async (code: string) => {
    if (code.length < 6) return
    setOtpError(null)
    setVerifyingOtp(true)
    await new Promise((r) => setTimeout(r, 600))
    setVerifyingOtp(false)
    if (!/^\d{6}$/.test(code)) {
      setOtpError('Enter a valid 6-digit code')
      return
    }
    setStep(3)
  }

  const onStep1 = (data: SignupStep1Data) => {
    setStep1Data(data)
    setOtp(emptyOtp())
    setOtpError(null)
    setResendSeconds(OTP_RESEND_SECONDS)
    setStep(2)
  }

  const onResend = () => {
    if (resendSeconds > 0) return
    setOtp(emptyOtp())
    setOtpError(null)
    setResendSeconds(OTP_RESEND_SECONDS)
  }

  const onStep3 = async (_data: SignupStep3Data) => {
    await new Promise((r) => setTimeout(r, 600))
    setStep(4)
    setTimeout(() => {
      setUser(
        {
          id: crypto.randomUUID(),
          name: step1Data?.name ?? 'Neural User',
          ...(method === 'email'
            ? { email: step1Data?.identifier }
            : { phone: step1Data?.identifier }),
        },
        true,
      )
      navigate(ROUTES.dashboard, { replace: true })
    }, 1800)
  }

  if (step === 4) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <CheckCircle2 className="h-16 w-16 animate-pulse text-neon-blue" />
        <h3 className="mt-4 font-display text-2xl font-bold">Neural Link Established</h3>
        <p className="mt-2 flex items-center justify-center gap-2 font-body text-white/50">
          <Loader2 className="h-4 w-4 animate-spin" />
          Redirecting to your command center...
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-2 flex justify-between gap-2">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex-1">
            <div
              className={`h-1 rounded-full transition-all duration-500 ${
                step > i + 1 ? 'bg-neon-blue' : step === i + 1 ? 'bg-neon-blue/80' : 'bg-white/10'
              }`}
            />
            <p
              className={`mt-2 text-center font-mono text-[9px] uppercase tracking-wider ${
                step >= i + 1 ? 'text-neon-blue' : 'text-white/25'
              }`}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key={`step1-${method}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-6"
          >
            <SignupStep1Fields
              method={method}
              onMethodChange={setMethod}
              onComplete={onStep1}
            />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-6 space-y-6"
          >
            <p className="text-center font-body text-white/60">
              Enter the 6-digit code sent to{' '}
              <span className="text-neon-blue">{step1Data?.identifier}</span>
            </p>
            <p className="text-center font-mono text-[10px] uppercase tracking-wider text-white/30">
              Demo: any 6 digits work
            </p>

            <OtpInput
              value={otp}
              onChange={setOtp}
              onComplete={verifyOtp}
              disabled={verifyingOtp}
              error={otpError ?? undefined}
            />

            <Button
              type="button"
              className="w-full"
              disabled={otp.join('').length < 6 || verifyingOtp}
              onClick={() => verifyOtp(otp.join(''))}
            >
              {verifyingOtp ? 'Verifying...' : 'Verify Neural Code'}
            </Button>

            <p className="text-center font-mono text-xs text-white/40">
              {resendSeconds > 0 ? (
                <>Resend code in {resendSeconds}s</>
              ) : (
                <button
                  type="button"
                  onClick={onResend}
                  className="text-neon-blue hover:underline"
                >
                  Resend code
                </button>
              )}
            </p>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full font-mono text-xs text-white/40 hover:text-neon-blue"
            >
              ← Back
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.form
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onSubmit={step3Form.handleSubmit(onStep3)}
            className="mt-6 space-y-5"
          >
            <PasswordInput
              id="password"
              label="Create Password"
              registration={step3Form.register('password')}
              error={step3Form.formState.errors.password?.message}
            />
            <PasswordInput
              id="confirm"
              label="Confirm Password"
              registration={step3Form.register('confirm')}
              error={step3Form.formState.errors.confirm?.message}
            />
            <p className="font-mono text-[10px] leading-relaxed text-white/35">
              Use 8+ characters with uppercase, lowercase, and a number.
            </p>
            <Button
              type="submit"
              className="w-full"
              disabled={step3Form.formState.isSubmitting}
            >
              {step3Form.formState.isSubmitting ? 'Securing...' : 'Complete Registration'}
            </Button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full font-mono text-xs text-white/40 hover:text-neon-blue"
            >
              ← Back
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {step < 4 && (
        <p className="mt-6 text-center font-body text-sm text-white/50">
          Already synced?{' '}
          <Link to={ROUTES.login} className="text-neon-blue hover:underline">
            Login
          </Link>
        </p>
      )}
    </div>
  )
}
