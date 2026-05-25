import { motion } from 'framer-motion'
import { ModuleCard } from '@/components/modules/ModuleCard'
import { AI_MODULES } from '@/constants/aiModules'

const MARQUEE_TAGS = AI_MODULES.map((m) => m.tag)

export function AIModulesSection() {
  return (
    <section
      id="ai-modules"
      className="relative overflow-hidden bg-deep-black py-28 sm:py-32"
      aria-label="AI Neural Modules"
    >
      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-neon-blue/8 blur-[140px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-electric-red/10 blur-[100px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-blue">
            Neural Command Grid
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide md:text-6xl">
            AI <span className="text-gradient-neon">Modules</span>
          </h2>
          <p className="mt-5 font-body text-lg text-white/55">
            Eight integrated intelligence layers — explore each module in a stable
            holographic grid built for clarity, not shuffle gimmicks.
          </p>
        </motion.div>

        <div className="relative mt-10 overflow-hidden border-y border-white/5 py-3">
          <div className="flex w-max animate-marquee gap-10 font-mono text-[10px] uppercase tracking-[0.5em] text-white/25">
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
              <span key={`${tag}-${i}`} className="shrink-0">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(160px,auto)] grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-4">
          {AI_MODULES.map((module, index) => (
            <ModuleCard key={module.id} module={module} index={index} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center font-mono text-[10px] uppercase tracking-[0.35em] text-white/30"
        >
          All modules synced · Neauro Vision mesh v2.4
        </motion.p>
      </div>
    </section>
  )
}
