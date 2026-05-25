import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { ROUTES } from '@/constants/routes'
import { useAppStore } from '@/app/store/useAppStore'
import { SplashScreen } from '@/features/splash/SplashScreen'
import { useLenisScroll } from '@/hooks/useLenisScroll'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { NoiseOverlay } from '@/components/effects/NoiseOverlay'
import { CursorGlow } from '@/components/effects/CursorGlow'
import { MouseFollower } from '@/components/effects/MouseFollower'
import { ScrollProgress } from '@/components/effects/ScrollProgress'
import { PageTransition } from '@/components/effects/PageTransition'

export function AppShell() {
  const splashComplete = useAppStore((s) => s.splashComplete)
  const setSplashComplete = useAppStore((s) => s.setSplashComplete)
  const location = useLocation()
  const isAuthRoute =
    location.pathname === ROUTES.login || location.pathname === ROUTES.signup

  useEffect(() => {
    if (isAuthRoute && !splashComplete) setSplashComplete(true)
  }, [isAuthRoute, splashComplete, setSplashComplete])

  useLenisScroll(splashComplete && !isAuthRoute)
  useLockBodyScroll(isAuthRoute)

  return (
    <>
      {!splashComplete && !isAuthRoute && <SplashScreen />}
      <NoiseOverlay />
      <CursorGlow />
      <MouseFollower />
      {!isAuthRoute && <ScrollProgress />}
      <PageTransition>
        <Outlet />
      </PageTransition>
    </>
  )
}
