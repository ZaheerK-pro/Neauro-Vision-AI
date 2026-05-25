import { useEffect, useRef } from 'react'
import { gsap } from '@/animations/gsap'
import { CanvasWrapper } from '@/components/three/CanvasWrapper'
import { HeroScene } from '@/components/three/HeroScene'
import { MagneticButton } from '@/components/cards/MagneticButton'
import { FloatingParticles } from '@/components/effects/FloatingParticles'
import { ROUTES } from '@/constants/routes'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power4.out', overwrite: 'auto' } })
      intro
        .fromTo(headlineRef.current, { y: 60 }, { y: 0, duration: 1 })
        .fromTo(subRef.current, { y: 24 }, { y: 0, duration: 0.7 }, '-=0.5')
        .fromTo(
          ctaRef.current?.children ?? [],
          { y: 20 },
          { y: 0, stagger: 0.1, duration: 0.6 },
          '-=0.35',
        )

      gsap.to('.hero-bg', {
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 bg-deep-black"
    >
      <div className="hero-bg absolute inset-0">
        <CanvasWrapper camera={{ position: [0, 0, 5], fov: 55 }}>
          <HeroScene />
        </CanvasWrapper>
      </div>

      <FloatingParticles count={20} />
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black/70 via-deep-black/40 to-deep-black pointer-events-none" />
      <div className="absolute inset-0 hud-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.5em] text-neon-blue mb-6">
          Neural Intelligence Platform v3.0
        </p>
        <h1
          ref={headlineRef}
          className="font-display text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
        >
          <span className="block text-gradient-neon">See Beyond</span>
          <span className="block text-white mt-2">Human Limits</span>
        </h1>
        <p
          ref={subRef}
          className="mx-auto mt-8 max-w-2xl font-body text-xl text-white/60 md:text-2xl"
        >
          Neauro Vision AI fuses cinematic 3D neural interfaces with
          production-grade intelligence — your gateway to the future of cognition.
        </p>
        <div ref={ctaRef} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton size="lg" to={ROUTES.signup}>
            Initialize Neural Link
          </MagneticButton>
          <MagneticButton size="lg" variant="outline" href="#showcase">
            Explore Showcase
          </MagneticButton>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-neon-blue to-transparent" />
      </div>
    </section>
  )
}
