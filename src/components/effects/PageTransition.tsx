import { useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

/** No opacity/blur wrapper — avoids flash while scrolling on the same page */
export function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation()

  return <div key={location.pathname}>{children}</div>
}
