import { AuthLayout } from '@/features/auth/components/AuthLayout'
import { SignupForm } from '@/features/auth/components/SignupForm'

export function SignupPage() {
  return (
    <AuthLayout
      mode="signup"
      title="Initialize Link"
      subtitle="Create your neural identity in three synchronized steps"
    >
      <SignupForm />
    </AuthLayout>
  )
}
