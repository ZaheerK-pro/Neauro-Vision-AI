import { useEffect, useRef } from 'react'
import { splitTextReveal } from '@/animations/gsap'
import { cn } from '@/lib/utils'

interface TextRevealProps {
  children: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  delay?: number
}

export function TextReveal({
  children,
  className,
  as: Tag = 'h2',
  delay = 0,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const tween = splitTextReveal(ref.current, { delay })
    return () => {
      tween?.kill()
    }
  }, [children, delay])

  return (
    <Tag ref={ref as never} className={cn('overflow-hidden', className)}>
      {children}
    </Tag>
  )
}
