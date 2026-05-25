import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

ScrollTrigger.config({ limitCallbacks: true })

export { gsap, ScrollTrigger }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const defaultEase = 'power3.out'

export function splitTextReveal(
  element: HTMLElement | null,
  options?: { stagger?: number; delay?: number },
) {
  if (!element || prefersReducedMotion()) return null

  const text = element.textContent ?? ''
  element.textContent = ''
  element.setAttribute('aria-label', text)

  const chars = text.split('')
  const spans = chars.map((char) => {
    const span = document.createElement('span')
    span.className = 'inline-block overflow-hidden'
    const inner = document.createElement('span')
    inner.className = 'inline-block will-change-transform'
    inner.textContent = char === ' ' ? '\u00A0' : char
    span.appendChild(inner)
    element.appendChild(span)
    return inner
  })

  return gsap.from(chars.map((_, i) => spans[i]), {
    yPercent: 120,
    opacity: 0,
    duration: 0.8,
    stagger: options?.stagger ?? 0.03,
    delay: options?.delay ?? 0,
    ease: defaultEase,
  })
}

export function fadeUp(
  targets: gsap.TweenTarget,
  options?: gsap.TweenVars,
) {
  if (prefersReducedMotion()) {
    return gsap.set(targets, { opacity: 1, y: 0 })
  }
  return gsap.fromTo(
    targets,
    { y: 40 },
    {
      y: 0,
      duration: 1,
      ease: defaultEase,
      overwrite: 'auto',
      ...options,
    },
  )
}

/**
 * Subtle scroll motion — NEVER changes opacity (prevents blank flashes).
 */
export function scrollReveal(
  targets: gsap.TweenTarget,
  options?: gsap.TweenVars & { scrollTrigger?: ScrollTrigger.Vars },
) {
  const elements = gsap.utils.toArray(targets) as HTMLElement[]
  if (elements.length === 0) return null

  if (prefersReducedMotion()) {
    gsap.set(elements, { y: 0, clearProps: 'transform' })
    return null
  }

  const { scrollTrigger: st, y = 24, ...tweenVars } = options ?? {}

  const triggerVars: ScrollTrigger.Vars = {
    start: 'top 90%',
    once: true,
    invalidateOnRefresh: false,
  }
  if (st && typeof st === 'object') {
    Object.assign(triggerVars, st)
  }
  if (!triggerVars.trigger) {
    triggerVars.trigger = elements[0]
  }

  gsap.set(elements, { opacity: 1, visibility: 'visible' })

  return gsap.fromTo(
    elements,
    { y },
    {
      y: 0,
      duration: 0.7,
      ease: defaultEase,
      stagger: tweenVars.stagger,
      overwrite: 'auto',
      ...tweenVars,
      scrollTrigger: triggerVars,
    },
  )
}

let refreshTimer = 0

export function scheduleScrollRefresh() {
  window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => {
    ScrollTrigger.refresh(false)
  }, 300)
}

export function refreshScrollTriggers() {
  scheduleScrollRefresh()
}
