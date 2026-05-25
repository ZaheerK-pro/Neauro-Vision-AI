import type Lenis from 'lenis'

let lenisRef: Lenis | null = null

export function setLenisInstance(instance: Lenis | null) {
  lenisRef = instance
}

export function getLenisInstance() {
  return lenisRef
}

const HEADER_OFFSET = 96

export function scrollToSection(hash: string) {
  const id = hash.replace(/^#/, '')
  if (!id) return

  const target = document.getElementById(id)
  if (!target) return

  const lenis = lenisRef

  if (lenis) {
    lenis.scrollTo(target, {
      offset: -HEADER_OFFSET,
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    return
  }

  const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  window.scrollTo({ top, behavior: 'smooth' })
}
