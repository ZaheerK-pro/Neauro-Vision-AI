import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { AuthMethod } from '@/types'
import { AuthMethodToggle } from './AuthMethodToggle'
import { LoginFormFields } from './LoginFormFields'

export function LoginForm() {
  const [method, setMethod] = useState<AuthMethod>('email')
  const [showForgot, setShowForgot] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [forgotSent, setForgotSent] = useState(false)

  const onForgotSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await new Promise((r) => setTimeout(r, 500))
    setForgotSent(true)
    setTimeout(() => {
      setForgotSent(false)
      setShowForgot(false)
    }, 2500)
  }

  return (
    <div className="space-y-5">
      <AuthMethodToggle
        method={method}
        onChange={setMethod}
        disabled={showForgot}
      />

      <AnimatePresence mode="wait">
        {showForgot ? (
          <motion.form
            key="forgot"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            onSubmit={onForgotSubmit}
            className="space-y-5"
          >
            <p className="font-body text-sm text-white/55">
              Enter your {method === 'email' ? 'email' : 'phone'} and we&apos;ll send a reset
              link.
            </p>
            <div>
              <Label htmlFor="forgot-identifier">
                {method === 'email' ? 'Email Address' : 'Phone Number'}
              </Label>
              <Input
                id="forgot-identifier"
                type={method === 'email' ? 'email' : 'tel'}
                required
                className="mt-2"
                placeholder={method === 'email' ? 'neural@vision.ai' : '+1 555 000 0000'}
              />
            </div>
            {forgotSent ? (
              <p className="rounded-lg border border-neon-blue/30 bg-neon-blue/10 px-3 py-2 text-center font-body text-sm text-neon-blue">
                Reset link sent. Check your inbox.
              </p>
            ) : (
              <Button type="submit" className="w-full">
                Send Reset Link
              </Button>
            )}
            <button
              type="button"
              onClick={() => setShowForgot(false)}
              className="w-full font-mono text-xs text-white/40 hover:text-neon-blue"
            >
              ← Back to login
            </button>
          </motion.form>
        ) : (
          <motion.div
            key={`login-${method}`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
          >
            <LoginFormFields
              method={method}
              onForgot={() => setShowForgot(true)}
              submitError={submitError}
              setSubmitError={setSubmitError}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
