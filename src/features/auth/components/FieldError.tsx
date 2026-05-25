interface FieldErrorProps {
  message?: string
}

export function FieldError({ message }: FieldErrorProps) {
  if (!message) return null
  return (
    <p className="mt-1.5 font-body text-sm text-electric-red" role="alert">
      {message}
    </p>
  )
}
