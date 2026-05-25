import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        'flex h-12 w-full rounded-lg border border-glass-border bg-void/80 px-4 py-2 font-body text-base text-white placeholder:text-white/30 backdrop-blur-sm transition-all duration-300',
        'focus:border-neon-blue/60 focus:outline-none focus:ring-2 focus:ring-neon-blue/20 focus:shadow-[0_0_20px_rgba(0,212,255,0.15)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
)
Input.displayName = 'Input'

export { Input }
