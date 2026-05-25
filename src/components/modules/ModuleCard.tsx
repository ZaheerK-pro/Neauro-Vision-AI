import { motion } from 'framer-motion'
import type { AIModule } from '@/constants/aiModules'
import { cn } from '@/lib/utils'

interface ModuleCardProps {
  module: AIModule
  index: number
}

export function ModuleCard({ module, index }: ModuleCardProps) {
  const Icon = module.icon
  const isBlue = module.accent === 'blue'

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={cn(
        'group relative overflow-hidden rounded-2xl p-6 sm:p-7',
        'glass-panel border transition-shadow duration-300',
        module.layout,
        isBlue
          ? 'hover:border-neon-blue/50 hover:shadow-[0_0_40px_rgba(0,212,255,0.2)]'
          : 'hover:border-electric-red/50 hover:shadow-[0_0_40px_rgba(255,23,68,0.15)]',
      )}
    >
      <div
        className={cn(
          'pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl opacity-40 transition-opacity group-hover:opacity-70',
          isBlue ? 'bg-neon-blue/50' : 'bg-electric-red/45',
        )}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'linear-gradient(105deg, transparent 40%, rgba(0,212,255,0.06) 50%, transparent 60%)',
        }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <span
          className={cn(
            'font-mono text-[10px] uppercase tracking-[0.35em]',
            isBlue ? 'text-neon-blue' : 'text-electric-red',
          )}
        >
          {module.tag}
        </span>
        <div className="flex flex-wrap justify-end gap-1">
          {module.indicators.map((ind) => (
            <span
              key={ind}
              className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[8px] text-white/45"
            >
              {ind}
            </span>
          ))}
        </div>
      </div>

      <div
        className={cn(
          'relative mt-5 flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110',
          isBlue
            ? 'border-neon-blue/35 bg-neon-blue/10 text-neon-blue'
            : 'border-electric-red/35 bg-electric-red/10 text-electric-red',
        )}
      >
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="relative mt-5 font-display text-xl font-bold uppercase tracking-wide sm:text-2xl">
        {module.title}
      </h3>
      <p className="relative mt-2 font-body text-base leading-relaxed text-white/55">
        {module.description}
      </p>

      <div className="relative mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/30">
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            isBlue ? 'bg-neon-blue animate-pulse' : 'bg-electric-red animate-pulse',
          )}
        />
        Module online
      </div>
    </motion.article>
  )
}
