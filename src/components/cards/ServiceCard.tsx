import { useRef, type MouseEvent } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  tag: string
  index: number
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  tag,
  index,
}: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent) => {
    const card = cardRef.current
    if (!card || card.dataset.front !== 'true') return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    const base = card.dataset.baseTransform ?? ''
    card.style.transform = `${base} rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = card.dataset.baseTransform ?? ''
  }

  return (
    <article
      ref={cardRef}
      data-deck-card
      data-card-index={index}
      className={cn(
        'glass-panel neon-border absolute left-0 right-0 top-0 mx-auto flex h-full w-full max-w-md flex-col justify-between rounded-2xl p-8',
        'origin-center will-change-transform',
        index % 2 === 0 ? 'shadow-neon-blue/20' : 'shadow-neon-red/20',
      )}
      style={{ transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-40" aria-hidden>
        <div
          className={cn(
            'absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl',
            index % 2 === 0 ? 'bg-neon-blue/50' : 'bg-electric-red/50',
          )}
        />
        <div
          className={cn(
            'absolute -left-6 bottom-0 h-24 w-24 rounded-full blur-2xl opacity-60',
            index % 2 === 0 ? 'bg-electric-red/30' : 'bg-neon-blue/30',
          )}
        />
      </div>

      <div className="relative">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neon-blue/80">
          {tag}
        </span>
        <div
          className={cn(
            'mt-6 flex h-14 w-14 items-center justify-center rounded-xl border',
            index % 2 === 0
              ? 'border-neon-blue/40 bg-neon-blue/15 text-neon-blue'
              : 'border-electric-red/40 bg-electric-red/15 text-electric-red',
          )}
        >
          <Icon className="h-7 w-7" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-bold tracking-wide">{title}</h3>
        <p className="mt-3 font-body text-lg text-white/65 leading-relaxed">{description}</p>
      </div>

      <div className="relative mt-8 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={cn(
            'h-full w-1/3 rounded-full',
            index % 2 === 0 ? 'bg-neon-blue' : 'bg-electric-red',
          )}
        />
      </div>
    </article>
  )
}
