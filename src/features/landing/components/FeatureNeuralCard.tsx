import { useRef, useState, type MouseEvent } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FeatureData {
  icon: LucideIcon
  title: string
  description: string
  color: 'blue' | 'red'
  tag: string
  metric: string
  metricLabel: string
  layout?: string
}

interface FeatureNeuralCardProps {
  feature: FeatureData
  index: number
  isActive: boolean
  onHover: (index: number | null) => void
}

export function FeatureNeuralCard({
  feature,
  index,
  isActive,
  onHover,
}: FeatureNeuralCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const [spot, setSpot] = useState({ x: 50, y: 50 })
  const Icon = feature.icon
  const isBlue = feature.color === 'blue'

  const handleMove = (e: MouseEvent) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setSpot({ x, y })
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`
  }

  const handleLeave = () => {
    const el = cardRef.current
    if (el) el.style.transform = ''
    onHover(null)
  }

  return (
    <article
      ref={cardRef}
      data-feature-card
      data-feature-index={index}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={handleLeave}
      onMouseMove={handleMove}
      onFocus={() => onHover(index)}
      onBlur={handleLeave}
      tabIndex={0}
      className={cn(
        'feature-neural-card group relative overflow-hidden rounded-xl border outline-none transition-[border-color,box-shadow,opacity,filter] duration-500',
        feature.layout,
        isBlue
          ? 'border-neon-blue/15 hover:border-neon-blue/45'
          : 'border-electric-red/15 hover:border-electric-red/45',
        isActive
          ? isBlue
            ? 'feature-neural-card-active-blue z-10'
            : 'feature-neural-card-active-red z-10'
          : 'opacity-90 saturate-[0.88] hover:opacity-100 hover:saturate-100',
      )}
      style={{
        background: isBlue
          ? 'linear-gradient(145deg, rgba(8,20,40,0.92) 0%, rgba(4,10,22,0.88) 100%)'
          : 'linear-gradient(145deg, rgba(24,8,16,0.92) 0%, rgba(12,4,10,0.88) 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{
          background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, ${
            isBlue ? 'rgba(0,212,255,0.16)' : 'rgba(255,23,68,0.14)'
          } 0%, transparent 55%)`,
        }}
      />

      <div
        className={cn(
          'pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full blur-2xl transition-opacity duration-500',
          isBlue ? 'bg-neon-blue/35' : 'bg-electric-red/30',
          isActive ? 'opacity-70' : 'opacity-25 group-hover:opacity-50',
        )}
      />

      <div className="relative flex h-full flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.28em]',
              isBlue
                ? 'border-neon-blue/30 bg-neon-blue/10 text-neon-blue'
                : 'border-electric-red/30 bg-electric-red/10 text-electric-red',
            )}
          >
            {feature.tag}
          </span>
          <span className="font-mono text-[9px] text-white/25">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="mt-3 flex items-start gap-3">
          <div
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105',
              isBlue
                ? 'border-neon-blue/35 bg-neon-blue/10 text-neon-blue'
                : 'border-electric-red/35 bg-electric-red/10 text-electric-red',
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-bold uppercase tracking-wide text-white sm:text-lg">
              {feature.title}
            </h3>
            <p className="mt-1 line-clamp-2 font-body text-xs leading-relaxed text-white/50 sm:text-sm">
              {feature.description}
            </p>
          </div>
        </div>

        <div
          className={cn(
            'mt-3 flex items-center justify-between gap-3 border-t pt-3',
            isBlue ? 'border-neon-blue/12' : 'border-electric-red/12',
          )}
        >
          <div>
            <p
              className={cn(
                'font-display text-lg font-bold leading-none',
                isBlue ? 'text-neon-blue' : 'text-electric-red',
              )}
            >
              {feature.metric}
            </p>
            <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.22em] text-white/38">
              {feature.metricLabel}
            </p>
          </div>
          <span
            className={cn(
              'h-1.5 w-1.5 shrink-0 rounded-full',
              isBlue ? 'bg-neon-blue animate-pulse' : 'bg-electric-red animate-pulse',
            )}
            aria-hidden
          />
        </div>
      </div>
    </article>
  )
}
