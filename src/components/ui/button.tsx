import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-display text-sm font-semibold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue/50 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-neon-blue/90 to-neon-blue-dim text-deep-black hover:shadow-[0_0_40px_rgba(0,212,255,0.5)]',
        destructive:
          'bg-gradient-to-r from-electric-red to-electric-red-dim text-white hover:shadow-[0_0_40px_rgba(255,23,68,0.5)]',
        outline:
          'border border-neon-blue/40 bg-transparent text-neon-blue hover:bg-neon-blue/10 hover:border-neon-blue',
        ghost: 'text-neon-blue hover:bg-neon-blue/10',
        glass:
          'glass-panel text-white border-glass-border hover:border-neon-blue/50 hover:shadow-neon-blue',
      },
      size: {
        default: 'h-11 px-6 py-2',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-13 px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
