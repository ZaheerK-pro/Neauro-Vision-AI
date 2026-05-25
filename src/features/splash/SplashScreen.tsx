import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/animations/gsap'
import { CanvasWrapper } from '@/components/three/CanvasWrapper'
import { SplashScene } from '@/components/three/SplashScene'
import { useAppStore } from '@/app/store/useAppStore'
import { ANIMATION } from '@/constants/theme'

export function SplashScreen() {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLHeadingElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const waveRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const setSplashComplete = useAppStore((s) => s.setSplashComplete)

  useEffect(() => {
    const container = containerRef.current
    const logo = logoRef.current
    const progressBar = progressRef.current
    const percent = percentRef.current
    const wave = waveRef.current
    if (!container || !logo || !progressBar || !percent || !wave) return

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(container, {
          opacity: 0,
          scale: 1.05,
          filter: 'blur(20px)',
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: () => setSplashComplete(true),
        })
      },
    })

    tl.from(container, { opacity: 0, duration: 0.3 })
      .from(logo.querySelectorAll('.logo-part'), {
        y: 80,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power4.out',
      })
      .from(
        wave,
        { scaleX: 0, opacity: 0, duration: 1.2, ease: 'power2.inOut' },
        '-=0.5',
      )
      .to(
        {},
        {
          duration: ANIMATION.splashDuration - 1.5,
          onUpdate: function () {
            const p = Math.round(this.progress() * 100)
            setProgress(p)
            gsap.set(progressBar, { scaleX: this.progress() })
            percent.textContent = `${p}%`
          },
        },
      )
      .to(logo, {
        textShadow: '0 0 40px rgba(0,212,255,0.8), 0 0 80px rgba(255,23,68,0.4)',
        duration: 0.5,
      })

    return () => {
      tl.kill()
    }
  }, [setSplashComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-deep-black"
      role="dialog"
      aria-label="Loading Neauro Vision AI"
    >
      <CanvasWrapper camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <SplashScene />
      </CanvasWrapper>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep-black/30 via-transparent to-deep-black" />
      <div className="pointer-events-none absolute inset-0 scanline opacity-50" aria-hidden />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h1
          ref={logoRef}
          className="font-display text-4xl font-black uppercase tracking-[0.2em] sm:text-6xl md:text-7xl"
        >
          <span className="logo-part block text-gradient-neon">Neauro</span>
          <span className="logo-part block text-white mt-1">Vision AI</span>
        </h1>

        <div
          ref={waveRef}
          className="mt-8 flex h-12 w-64 items-end justify-center gap-1 origin-center sm:w-80"
          aria-hidden
        >
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={i}
              className="w-1 rounded-full bg-gradient-to-t from-electric-red to-neon-blue"
              style={{
                height: `${20 + Math.sin(i * 0.5) * 15}px`,
                animation: `pulse ${0.8 + (i % 5) * 0.1}s ease-in-out infinite alternate`,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>

        <div className="mt-10 w-64 sm:w-80">
          <div className="flex justify-between font-mono text-xs text-neon-blue/80 mb-2">
            <span>INITIALIZING NEURAL CORE</span>
            <span ref={percentRef}>0%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div
              ref={progressRef}
              className="h-full origin-left bg-gradient-to-r from-neon-blue to-electric-red"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.4em] text-white/30">
          Syncing synaptic mesh · {progress}%
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-neon-blue/5 to-transparent" />
    </div>
  )
}
