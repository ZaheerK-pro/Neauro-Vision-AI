import { Link } from 'react-router-dom'
import { Button, type ButtonProps } from '@/components/ui/button'
import { useMagnetic } from '@/hooks/useMagnetic'
import { cn } from '@/lib/utils'

interface MagneticButtonProps extends ButtonProps {
  href?: string
  to?: string
}

export function MagneticButton({
  href,
  to,
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic(0.25)

  const content = (
    <Button
      ref={ref as never}
      className={cn('transition-transform duration-200', className)}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {children}
    </Button>
  )

  if (to) {
    return (
      <Link to={to} className="inline-block">
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    )
  }

  return content
}
