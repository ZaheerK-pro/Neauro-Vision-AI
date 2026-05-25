import { useEffect, useRef } from 'react'
import { getLenisInstance } from '@/lib/scrollToSection'

/** Scroll distance (px) over which the header fully shrinks */
const SHRINK_DISTANCE = 160

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

function shrinkFromScrollY(y: number) {
  return easeOutCubic(Math.min(1, Math.max(0, y / SHRINK_DISTANCE)))
}

/**
 * Drives `--nav-shrink` (0 → 1) on the header for smooth, scroll-linked styling.
 * Updates via rAF to avoid re-rendering every scroll frame.
 */
export function useNavShrink() {
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let raf = 0
    let scrollY = window.scrollY

    const apply = (y: number) => {
      scrollY = y
      headerRef.current?.style.setProperty(
        '--nav-shrink',
        shrinkFromScrollY(y).toFixed(4),
      )
    }

    const update = () => {
      raf = 0
      apply(scrollY)
    }

    const schedule = (y: number) => {
      scrollY = y
      if (!raf) raf = requestAnimationFrame(update)
    }

    const onWindowScroll = () => schedule(window.scrollY)

    window.addEventListener('scroll', onWindowScroll, { passive: true })
    apply(window.scrollY)

    let lenisOff: (() => void) | undefined
    const bindLenis = () => {
      const lenis = getLenisInstance()
      if (!lenis || lenisOff) return

      const onLenisScroll = () => schedule(lenis.scroll)
      lenis.on('scroll', onLenisScroll)
      lenisOff = () => lenis.off('scroll', onLenisScroll)
    }

    bindLenis()
    const lenisPoll = window.setInterval(bindLenis, 400)

    return () => {
      window.removeEventListener('scroll', onWindowScroll)
      window.clearInterval(lenisPoll)
      lenisOff?.()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return headerRef
}
