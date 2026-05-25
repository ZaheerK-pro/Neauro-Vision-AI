import { useState, useEffect } from 'react'
import { useNavShrink } from '@/hooks/useNavShrink'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Menu, X, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NAV_LINKS } from '@/constants/content'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'
import { scrollToSection } from '@/lib/scrollToSection'

function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neon-blue/40 bg-neon-blue/10 md:h-10 md:w-10 md:rounded-xl',
        className,
      )}
    >
      <svg viewBox="0 0 32 32" className="h-[18px] w-[18px] md:h-5 md:w-5" aria-hidden>
        <circle
          cx="16"
          cy="16"
          r="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-neon-blue/80"
        />
        <circle cx="16" cy="16" r="4" className="fill-neon-blue" />
        <circle
          cx="16"
          cy="16"
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          className="text-electric-red/70"
        />
      </svg>
    </span>
  )
}

export function Navbar() {
  const headerRef = useNavShrink()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia('(min-width: 768px)').matches) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const closeMenu = () => setOpen(false)

  const handleSectionNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault()
    e.stopPropagation()

    const go = () => scrollToSection(href)

    if (open) {
      setOpen(false)
      // Wait for menu close + body scroll unlock before Lenis can scroll
      window.setTimeout(go, 320)
    } else {
      go()
    }
  }

  return (
    <header
      ref={headerRef}
      className="site-header fixed left-0 right-0 top-0 z-50"
    >
      <div className="nav-shell relative px-3 md:px-6">
        {/* Mobile: single card — bar + menu expand together */}
        <div
          className={cn(
            'nav-mobile-card relative z-[60] overflow-hidden rounded-2xl border md:hidden',
            open && 'mobile-nav-open border-neon-blue/35 shadow-[0_12px_48px_rgba(0,0,0,0.55)]',
          )}
        >
          <div className="flex items-center justify-between gap-3 px-3 py-2.5">
            <Link
              to={ROUTES.home}
              onClick={closeMenu}
              className="flex min-w-0 flex-1 items-center gap-2.5"
            >
              <LogoMark />
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="block truncate font-display text-[11px] font-bold tracking-[0.18em] text-white">
                  NEAURO
                  <span className="text-gradient-neon"> VISION</span>
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.28em] text-white/40">
                  Neural AI
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all',
                open
                  ? 'border-electric-red/50 bg-electric-red/15 text-electric-red'
                  : 'border-neon-blue/35 bg-neon-blue/10 text-neon-blue',
              )}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                exit={{ height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-white/10"
              >
                <div className="bg-void px-3 pb-4 pt-3">
                  <p className="mb-2 px-1 font-mono text-[9px] uppercase tracking-[0.35em] text-white/35">
                    Navigate
                  </p>
                  <ul className="space-y-1">
                    {NAV_LINKS.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={(e) => handleSectionNav(e, link.href)}
                          className="mobile-nav-link flex items-center justify-between rounded-xl px-3 py-3.5 font-mono text-xs uppercase tracking-widest text-white/90 active:bg-neon-blue/15"
                        >
                          {link.label}
                          <ChevronRight className="h-4 w-4 text-neon-blue/50" />
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                    <Button variant="outline" size="sm" asChild className="h-11 w-full">
                      <Link to={ROUTES.login} onClick={closeMenu}>
                        Login
                      </Link>
                    </Button>
                    <Button size="sm" asChild className="h-11 w-full">
                      <Link to={ROUTES.signup} onClick={closeMenu}>
                        Get Started
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop: pill bar */}
        <nav className="nav-bar-desktop relative hidden items-center justify-between gap-4 overflow-hidden rounded-full border px-6 py-2.5 md:flex">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35] scanline"
            aria-hidden
          />

          <Link
            to={ROUTES.home}
            className="group relative z-10 flex shrink-0 items-center gap-3"
          >
            <LogoMark className="transition-all duration-300 group-hover:border-neon-blue/70 group-hover:shadow-[0_0_24px_rgba(0,212,255,0.35)]" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-[0.2em] text-white">
                NEAURO
                <span className="text-gradient-neon"> VISION</span>
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.35em] text-white/40">
                Neural AI Platform
              </span>
            </span>
          </Link>

          <ul className="relative z-10 flex flex-1 items-center justify-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleSectionNav(e, link.href)}
                  className="nav-link-glow relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-neon-blue"
                >
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="relative z-10 flex shrink-0 items-center gap-2">
            <span className="mr-1 hidden items-center gap-1.5 rounded-full border border-neon-blue/25 bg-neon-blue/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-neon-blue xl:flex">
              <Sparkles className="h-3 w-3" aria-hidden />
              Live v3
            </span>
            <div className="mx-1 hidden h-6 w-px bg-gradient-to-b from-transparent via-neon-blue/40 to-transparent lg:block" />
            <Button variant="ghost" size="sm" asChild className="text-white/70 hover:text-neon-blue">
              <Link to={ROUTES.login}>Login</Link>
            </Button>
            <Button
              size="sm"
              asChild
              className="shadow-[0_0_28px_rgba(0,212,255,0.35)] hover:shadow-[0_0_36px_rgba(0,212,255,0.5)]"
            >
              <Link to={ROUTES.signup}>Get Started</Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
