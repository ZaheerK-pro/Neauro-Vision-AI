import type { ReactNode } from 'react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Brain, Cpu, Shield, Sparkles, Zap } from 'lucide-react'
import { CanvasWrapper } from '@/components/three/CanvasWrapper'
import { AuthScene } from '@/components/three/AuthScene'
import { ROUTES } from '@/constants/routes'

type AuthMode = 'login' | 'signup'

interface AuthLayoutProps {
  children: ReactNode
  title: string
  subtitle: string
  /** Login vs signup marketing copy */
  mode?: AuthMode
}

const HERO_COPY = {
  login: {
    badge: 'Secure gateway',
    headline: 'Re-enter the neural grid',
    description:
      'Vision pipelines, adaptive models, and live telemetry in one command center—synced to your workspace.',
    bullets: [
      { Icon: Brain, text: 'Multi-modal perception stacks' },
      { Icon: Shield, text: 'Session hardening & audit trails' },
      { Icon: Zap, text: 'Low-latency inference routing' },
    ],
  },
  signup: {
    badge: 'New neural identity',
    headline: 'Initialize your command center',
    description:
      'Verify your channel, confirm the neural code, and secure credentials in three guided steps.',
    bullets: [
      { Icon: Sparkles, text: 'Guided onboarding & OTP verify' },
      { Icon: Cpu, text: 'Role-ready dashboard access' },
      { Icon: Shield, text: 'Password policy enforced' },
    ],
  },
} as const

export function AuthLayout({ children, title, subtitle, mode = 'login' }: AuthLayoutProps) {
  const hero = HERO_COPY[mode]
  const reduceMotion = useReducedMotion()

  const heroItem = useMemo(
    () =>
      reduceMotion
        ? {
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { duration: 0.12 } },
          }
        : {
            hidden: { opacity: 0, y: 14 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
            },
          },
    [reduceMotion],
  )

  const listItem = useMemo(
    () =>
      reduceMotion
        ? {
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { duration: 0.12 } },
          }
        : {
            hidden: { opacity: 0, x: -10 },
            show: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
            },
          },
    [reduceMotion],
  )

  const heroContainer = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: reduceMotion
          ? { duration: 0.15, staggerChildren: 0, delayChildren: 0 }
          : { staggerChildren: 0.075, delayChildren: 0.1 },
      },
    }),
    [reduceMotion],
  )

  const bulletList = useMemo(
    () => ({
      hidden: {},
      show: {
        transition: reduceMotion
          ? { staggerChildren: 0, delayChildren: 0 }
          : { staggerChildren: 0.07, delayChildren: 0.05 },
      },
    }),
    [reduceMotion],
  )

  return (
    <div
      className={
        // Mobile: body scroll is locked on auth routes — this shell scrolls hero + form.
        // Desktop: fixed row height; only the form column scrolls.
        'flex h-[100dvh] min-h-0 flex-col overflow-y-auto overflow-x-hidden bg-deep-black ' +
        'touch-pan-y md:flex-row md:overflow-hidden'
      }
    >
      {/* Visual + 3D */}
      <div className="relative min-h-[34vh] w-full shrink-0 overflow-hidden md:sticky md:top-0 md:h-full md:w-[50%] md:min-h-0 md:shrink-0 lg:w-[52%]">
        <CanvasWrapper
          camera={{ position: [0, 0, 5], fov: 48 }}
          className="opacity-90 md:opacity-100"
          dpr={[1, 1.25]}
        >
          <AuthScene />
        </CanvasWrapper>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep-black/80 via-slate-950/45 to-deep-black md:bg-gradient-to-r md:from-deep-black/92 md:via-slate-950/32 md:to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-1/4 top-1/2 h-[min(80vh,600px)] w-[min(80vw,520px)] -translate-y-1/2 rounded-full bg-sky-400/[0.07] blur-3xl motion-reduce:hidden md:left-0 md:right-auto md:translate-x-[-12%]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-black/50 via-transparent to-slate-900/20 md:bg-gradient-to-t md:from-transparent md:via-transparent md:to-slate-950/25 motion-reduce:hidden"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 hud-grid opacity-[0.14] md:opacity-[0.18]" aria-hidden />

        <div className="relative z-10 flex h-full min-h-[34vh] flex-col justify-end p-5 pb-7 md:min-h-0 md:justify-center md:p-10 lg:p-14">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="max-w-lg"
          >
            <motion.p
              variants={heroItem}
              className="inline-flex items-center rounded-md border border-sky-400/20 bg-sky-950/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-200/90"
            >
              {hero.badge}
            </motion.p>
            <motion.h2
              variants={heroItem}
              className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-white md:mt-5 md:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
            >
              {hero.headline}
            </motion.h2>
            <motion.p
              variants={heroItem}
              className="mt-3 max-w-md font-body text-xs leading-relaxed text-white/58 md:mt-4 md:text-base"
            >
              {hero.description}
            </motion.p>
            <motion.ul
              variants={bulletList}
              initial="hidden"
              animate="show"
              className="mt-8 hidden space-y-2.5 md:block"
            >
              {hero.bullets.map(({ Icon, text }) => (
                <motion.li
                  key={text}
                  variants={listItem}
                  className="group flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.035] py-3 pl-3.5 pr-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-sm transition-colors hover:border-sky-400/20 hover:bg-white/[0.045]"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-sky-950/20 text-sky-300/90 transition-colors group-hover:border-sky-400/25">
                    <Icon className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span className="font-body text-sm leading-snug text-white/78 md:text-[15px]">
                    {text}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>

      {/* Form */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-start px-4 py-5 md:min-h-0 md:justify-center md:overflow-y-auto md:overscroll-contain md:px-8 md:py-10 lg:px-14">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_70%_15%,rgba(56,189,248,0.07),transparent_55%)]"
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-md pb-2">
          <Link
            to={ROUTES.home}
            className="mb-4 inline-flex items-center gap-1 font-display text-sm font-bold tracking-widest text-white/80 transition-colors hover:text-sky-300"
          >
            ← NEAURO VISION AI
          </Link>

          <div className="glass-panel overflow-hidden rounded-2xl p-6 ring-1 ring-white/[0.06] md:p-8">
            <h1 className="font-display text-2xl font-bold uppercase tracking-wide md:text-3xl">
              {title}
            </h1>
            <p className="mt-1.5 font-body text-sm text-white/50 md:text-base">{subtitle}</p>
            <div className="mt-5 md:mt-6">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
