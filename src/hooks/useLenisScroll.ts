import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from '@/animations/gsap'
import { ScrollTrigger } from '@/animations/gsap'
import { setLenisInstance, scrollToSection } from '@/lib/scrollToSection'

/**
 * Smooth scroll via Lenis, synced with ScrollTrigger.
 * Handles in-page #anchor links (required for mobile nav + Lenis).
 */
export function useLenisScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) {
      setLenisInstance(null)
      return
    }

    const lenis = new Lenis({
      duration: 1,
      lerp: 0.12,
      smoothWheel: true,
      autoRaf: false,
    })

    setLenisInstance(lenis)

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#' || hash.length < 2) return

      const id = hash.slice(1)
      if (!document.getElementById(id)) return

      // Mobile menu locks body scroll — Navbar handles those clicks with a delay
      if (document.body.style.overflow === 'hidden') return

      e.preventDefault()
      scrollToSection(hash)
    }

    document.addEventListener('click', onAnchorClick)

    const onTicker = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTicker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      document.removeEventListener('click', onAnchorClick)
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(onTicker)
      lenis.destroy()
      setLenisInstance(null)
    }
  }, [enabled])
}
