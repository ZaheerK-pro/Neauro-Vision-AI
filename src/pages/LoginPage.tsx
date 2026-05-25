import { AuthLayout } from '@/features/auth/components/AuthLayout'
import { LoginForm } from '@/features/auth/components/LoginForm'

export function LoginPage() {
  return (
    <AuthLayout
      mode="login"
      title="Neural Access"
      subtitle="Authenticate to enter the Neauro Vision command center"
    >
      <LoginForm />
    </AuthLayout>
  )
}
