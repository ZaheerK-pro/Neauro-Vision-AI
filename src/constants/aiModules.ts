import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  Bot,
  Brain,
  Cpu,
  Eye,
  Mic,
  Shield,
  Sparkles,
} from 'lucide-react'

export interface AIModule {
  id: string
  icon: LucideIcon
  title: string
  description: string
  tag: string
  accent: 'blue' | 'red'
  indicators: string[]
  /** Tailwind grid placement on md+ */
  layout: string
}

export const AI_MODULES: AIModule[] = [
  {
    id: 'vision',
    icon: Eye,
    title: 'AI Vision',
    description:
      'Multi-spectral perception with real-time spatial intelligence and depth mapping.',
    tag: 'VISION',
    accent: 'blue',
    indicators: ['LIVE', '4K'],
    layout: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'neural',
    icon: Brain,
    title: 'Neural Intelligence',
    description: 'Adaptive cognition mesh that learns context across your entire stack.',
    tag: 'NEURAL',
    accent: 'red',
    indicators: ['SYNC', 'MESH'],
    layout: 'md:col-span-2',
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'AI Analytics',
    description: 'Pattern recognition and forecasting at hyper-dimensional scale.',
    tag: 'ANALYTICS',
    accent: 'blue',
    indicators: ['INSIGHT'],
    layout: 'md:col-span-1',
  },
  {
    id: 'quantum',
    icon: Cpu,
    title: 'Quantum Processing',
    description: 'Accelerated inference beyond classical compute boundaries.',
    tag: 'QUANTUM',
    accent: 'red',
    indicators: ['QBIT'],
    layout: 'md:col-span-1',
  },
  {
    id: 'automation',
    icon: Bot,
    title: 'AI Automation',
    description: 'Autonomous agents orchestrating workflows end-to-end.',
    tag: 'AUTO',
    accent: 'blue',
    indicators: ['AGENT'],
    layout: 'md:col-span-2',
  },
  {
    id: 'voice',
    icon: Mic,
    title: 'Voice AI',
    description: 'Neural voice with emotional tone and multilingual fluency.',
    tag: 'VOICE',
    accent: 'red',
    indicators: ['HD'],
    layout: 'md:col-span-1',
  },
  {
    id: 'security',
    icon: Shield,
    title: 'AI Security',
    description: 'Zero-trust encryption with predictive threat neutralization.',
    tag: 'SECURE',
    accent: 'blue',
    indicators: ['TRUST'],
    layout: 'md:col-span-1',
  },
  {
    id: 'predictive',
    icon: Sparkles,
    title: 'Predictive Engine',
    description: 'Probabilistic future-state modeling with confidence mapping.',
    tag: 'PREDICT',
    accent: 'red',
    indicators: ['FORECAST'],
    layout: 'md:col-span-2',
  },
]
