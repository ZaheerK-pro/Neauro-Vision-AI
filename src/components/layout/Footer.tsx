import { Link } from 'react-router-dom'
import { Code2, Radio, Globe } from 'lucide-react'
import { ROUTES } from '@/constants/routes'

export function Footer() {
  return (
    <footer className="relative border-t border-glass-border bg-void/80 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-xl font-bold tracking-widest">
              <span className="text-neon-blue">NEAURO</span> VISION AI
            </p>
            <p className="mt-4 max-w-md font-body text-white/50 text-lg">
              The neural operating system for the next generation of intelligent
              enterprises. Cinematic AI. Production-grade power.
            </p>
          </div>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-neon-blue mb-4">
              Platform
            </h4>
            <ul className="space-y-2 font-body text-white/60">
              <li><a href="#features" className="hover:text-neon-blue transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-neon-blue transition-colors">Pricing</a></li>
              <li><a href="#faq" className="hover:text-neon-blue transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-neon-blue mb-4">
              Account
            </h4>
            <ul className="space-y-2 font-body text-white/60">
              <li><Link to={ROUTES.login} className="hover:text-neon-blue transition-colors">Login</Link></li>
              <li><Link to={ROUTES.signup} className="hover:text-neon-blue transition-colors">Sign Up</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-glass-border pt-8 md:flex-row">
          <p className="font-mono text-xs text-white/40">
            © {new Date().getFullYear()} Neauro Vision AI. All rights reserved.
          </p>
          <div className="flex gap-4">
            {[Code2, Radio, Globe].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="text-white/40 hover:text-neon-blue transition-colors"
                aria-label="Social link"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
