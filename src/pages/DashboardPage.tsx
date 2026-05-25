import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/app/store/useAuthStore'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'

export function DashboardPage() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate(ROUTES.home, { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="glass-panel neon-border max-w-lg rounded-2xl p-12 text-center">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-neon-blue">
          Command Center
        </p>
        <h1 className="font-display text-3xl font-bold">
          Welcome, {user?.name ?? 'Neural User'}
        </h1>
        {(user?.email || user?.phone) && (
          <p className="mt-2 font-mono text-xs text-white/40">
            {user.email ?? user.phone}
          </p>
        )}
        <p className="mt-4 font-body text-white/50">
          Your neural dashboard is initializing. Full command interface coming soon.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button variant="outline" asChild>
            <Link to={ROUTES.home}>Return Home</Link>
          </Button>
          <Button variant="destructive" onClick={handleLogout}>
            Disconnect
          </Button>
        </div>
      </div>
    </div>
  )
}
