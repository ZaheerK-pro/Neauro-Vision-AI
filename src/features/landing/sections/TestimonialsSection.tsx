import { TESTIMONIALS } from '@/constants/content'
import { Quote } from 'lucide-react'

export function TestimonialsSection() {
  return (
    <section className="relative bg-deep-black py-32">
      <div className="absolute left-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-electric-red/5 blur-[100px] pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-electric-red mb-4">
            Testimonials
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase">
            Trusted by <span className="text-gradient-neon">Visionaries</span>
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.author}
              className="glass-panel neon-border rounded-2xl p-8"
            >
              <Quote className="h-8 w-8 text-neon-blue/40 mb-4" />
              <p className="font-body text-lg text-white/70 leading-relaxed italic">
                "{t.quote}"
              </p>
              <footer className="mt-6 border-t border-glass-border pt-4">
                <cite className="not-italic font-display font-semibold text-neon-blue">
                  {t.author}
                </cite>
                <p className="font-mono text-xs text-white/40 mt-1">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
