import { useEffect, useRef } from 'react'
import { gsap } from '@/animations/gsap'

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        start: 'top top',
        end: 'max',
        scrub: 0.3,
      },
    })

    return () => tween.scrollTrigger?.kill()
  }, [])

  return (
    <div className="fixed left-0 top-0 z-[200] h-[2px] w-full bg-white/5" aria-hidden>
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-neon-blue via-white to-electric-red"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}
