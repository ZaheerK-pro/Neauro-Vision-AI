import { Check } from 'lucide-react'
import { PRICING_PLANS } from '@/constants/content'
import { MagneticButton } from '@/components/cards/MagneticButton'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'

export function PricingSection() {
  return (
    <section id="pricing" className="relative bg-void py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-blue mb-4">
            Pricing
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase">
            Choose Your <span className="text-gradient-neon">Neural Tier</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                'glass-panel rounded-2xl p-8 flex flex-col',
                plan.highlighted && 'neon-border lg:scale-105 shadow-neon-blue',
              )}
            >
              {plan.highlighted && (
                <span className="font-mono text-[10px] uppercase tracking-widest text-neon-blue mb-4">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
              <p className="mt-2 font-body text-white/50">{plan.description}</p>
              <p className="mt-6 font-display text-5xl font-black">
                {plan.price !== null ? (
                  <>
                    <span className="text-neon-blue">$</span>
                    {plan.price}
                    <span className="text-lg font-body text-white/40">/mo</span>
                  </>
                ) : (
                  <span className="text-gradient-neon text-3xl">Custom</span>
                )}
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 font-body text-white/70">
                    <Check className="h-4 w-4 shrink-0 text-neon-blue" />
                    {f}
                  </li>
                ))}
              </ul>
              <MagneticButton
                className="mt-8 w-full"
                variant={plan.highlighted ? 'default' : 'glass'}
                to={ROUTES.signup}
              >
                {plan.price !== null ? 'Get Started' : 'Contact Sales'}
              </MagneticButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
