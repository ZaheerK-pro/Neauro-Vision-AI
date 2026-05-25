import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/animations/gsap'
import { AI_FEATURES } from '@/constants/content'
import { FeatureNeuralCard } from '@/features/landing/components/FeatureNeuralCard'
import { FeaturesNeuralMesh } from '@/features/landing/components/FeaturesNeuralMesh'
import { cn } from '@/lib/utils'
import { Zap } from 'lucide-react'

const FEATURE_TAGS = AI_FEATURES.map((f) => f.tag)

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const isHoveringRef = useRef(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 32,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('[data-feature-card]', {
        y: 36,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!isHoveringRef.current) {
        setActiveIndex((prev) => (prev + 1) % AI_FEATURES.length)
      }
    }, 4000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="features"
      className="features-section relative overflow-hidden bg-void py-16 sm:py-20"
    >
      <FeaturesNeuralMesh />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep-black via-transparent to-deep-black" />
      <div className="pointer-events-none absolute left-0 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-neon-blue/6 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 translate-x-1/4 rounded-full bg-electric-red/8 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        {/* Compact header */}
        <div ref={headerRef} className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-neon-blue">
            Core Capabilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide sm:text-4xl md:text-5xl">
            Neural <span className="text-gradient-neon">Architecture</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-body text-sm leading-relaxed text-white/55 sm:text-base">
            Six intelligence layers in sync — hover a card or tap a node below.
          </p>

          {/* Node selector — replaces tall orbital panel */}
          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label="Feature highlights"
          >
            {AI_FEATURES.map((feature, i) => {
              const isOn = activeIndex === i
              return (
                <button
                  key={feature.title}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] transition-all duration-300',
                    isOn
                      ? feature.color === 'blue'
                        ? 'border-neon-blue/50 bg-neon-blue/15 text-neon-blue shadow-[0_0_20px_rgba(0,212,255,0.15)]'
                        : 'border-electric-red/50 bg-electric-red/15 text-electric-red shadow-[0_0_20px_rgba(255,23,68,0.12)]'
                      : 'border-white/10 bg-white/5 text-white/40 hover:border-white/25 hover:text-white/70',
                  )}
                >
                  {feature.tag}
                </button>
              )
            })}
          </div>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-neon-blue/20 bg-neon-blue/5 px-3 py-1.5">
            <Zap className="h-3.5 w-3.5 text-neon-blue" aria-hidden />
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/45">
              Active:{' '}
              <span className="text-neon-blue">{AI_FEATURES[activeIndex].title}</span>
              <span className="mx-2 text-white/20">·</span>
              <span className="text-white/35">2.4M ops/s</span>
            </p>
          </div>
        </div>

        {/* Thin marquee */}
        <div className="relative mt-8 overflow-hidden border-y border-white/5 py-2">
          <div className="flex w-max animate-marquee gap-10 font-mono text-[9px] uppercase tracking-[0.4em] text-white/20">
            {[...FEATURE_TAGS, ...FEATURE_TAGS].map((tag, i) => (
              <span key={`${tag}-${i}`} className="flex shrink-0 items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-neon-blue/40" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Compact 3×2 grid */}
        <div
          ref={gridRef}
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
          onMouseEnter={() => {
            isHoveringRef.current = true
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false
          }}
        >
          {AI_FEATURES.map((feature, index) => (
            <FeatureNeuralCard
              key={feature.title}
              feature={feature}
              index={index}
              isActive={activeIndex === index}
              onHover={(i) => {
                if (i !== null) {
                  isHoveringRef.current = true
                  setActiveIndex(i)
                } else {
                  isHoveringRef.current = false
                }
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
