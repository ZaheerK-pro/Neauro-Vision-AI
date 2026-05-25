import { AppRouter } from '@/app/router'
import { useEffect } from 'react'
import { useAppStore } from '@/app/store/useAppStore'

export default function App() {
  const setReducedMotion = useAppStore((s) => s.setReducedMotion)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [setReducedMotion])

  return <AppRouter />
}
