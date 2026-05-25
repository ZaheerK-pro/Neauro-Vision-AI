import { useMousePosition } from '@/hooks/useMousePosition'
import { useMediaQuery } from '@/hooks/useMediaQuery'

export function CursorGlow() {
  const { x, y } = useMousePosition()
  const isMobile = useMediaQuery('(max-width: 768px)')

  if (isMobile) return null

  return (
    <div
      className="pointer-events-none fixed z-[90] mix-blend-screen"
      style={{
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
      }}
      aria-hidden
    >
      <div className="h-64 w-64 rounded-full bg-neon-blue/10 blur-[80px]" />
      <div className="absolute inset-8 rounded-full bg-electric-red/5 blur-[60px]" />
    </div>
  )
}
