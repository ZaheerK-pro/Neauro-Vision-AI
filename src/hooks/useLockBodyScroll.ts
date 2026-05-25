import { useEffect } from 'react'

/** Prevents page scroll (e.g. login / signup). Restores on unmount or when disabled. */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    window.scrollTo(0, 0)
    const html = document.documentElement
    const { body } = document

    html.classList.add('auth-route')
    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow

    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    return () => {
      html.classList.remove('auth-route')
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
    }
  }, [locked])
}
