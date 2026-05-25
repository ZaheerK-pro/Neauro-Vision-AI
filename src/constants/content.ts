import {
  Brain,
  Cpu,
  Eye,
  Layers,
  Network,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react'

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'AI Modules', href: '#ai-modules' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const

export const AI_FEATURES = [
  {
    icon: Brain,
    title: 'Neural Cognition',
    description:
      'Deep learning models that adapt in real-time to your workflow patterns and decision context.',
    color: 'blue' as const,
    tag: 'Cognition',
    metric: '98.7%',
    metricLabel: 'Adapt accuracy',
    layout: 'md:col-span-2 md:row-span-2',
  },
  {
    icon: Eye,
    title: 'Vision Intelligence',
    description:
      'Multi-modal perception engine processing visual, spatial, and temporal data streams.',
    color: 'red' as const,
    tag: 'Perception',
    metric: '4K+',
    metricLabel: 'Streams/sec',
    layout: 'md:col-span-1 md:row-span-1',
  },
  {
    icon: Network,
    title: 'Synaptic Mesh',
    description:
      'Distributed neural mesh architecture with sub-millisecond node synchronization.',
    color: 'blue' as const,
    tag: 'Mesh',
    metric: '<1ms',
    metricLabel: 'Sync latency',
    layout: 'md:col-span-1 md:row-span-2',
  },
  {
    icon: Shield,
    title: 'Quantum Security',
    description:
      'Military-grade encryption with predictive threat neutralization protocols.',
    color: 'red' as const,
    tag: 'Security',
    metric: '0',
    metricLabel: 'Breaches logged',
    layout: 'md:col-span-2 md:row-span-1',
  },
  {
    icon: Cpu,
    title: 'Edge Compute',
    description:
      'On-device inference with cloud-scale model orchestration and failover.',
    color: 'blue' as const,
    tag: 'Compute',
    metric: '12×',
    metricLabel: 'Faster inference',
    layout: 'md:col-span-1 md:row-span-1',
  },
  {
    icon: Sparkles,
    title: 'Generative Core',
    description:
      'Next-gen generative pipelines for code, design, and strategic intelligence.',
    color: 'red' as const,
    tag: 'Generate',
    metric: '∞',
    metricLabel: 'Creative modes',
    layout: 'md:col-span-1 md:row-span-1',
  },
] as const

export const SERVICE_CARDS = [
  {
    icon: Zap,
    title: 'Neural API',
    description: 'Enterprise-grade API with 99.99% uptime and global edge deployment.',
    tag: 'API',
  },
  {
    icon: Layers,
    title: 'Vision Studio',
    description: 'No-code AI workspace for building custom vision pipelines.',
    tag: 'Studio',
  },
  {
    icon: Brain,
    title: 'Mind Sync',
    description: 'Collaborative AI agents that learn from your team\'s collective intelligence.',
    tag: 'Agents',
  },
  {
    icon: Shield,
    title: 'Secure Vault',
    description: 'Zero-trust data vault with homomorphic encryption at rest.',
    tag: 'Security',
  },
  {
    icon: Network,
    title: 'Mesh Deploy',
    description: 'One-click deployment across hybrid cloud and on-premise infrastructure.',
    tag: 'Deploy',
  },
] as const

export const TESTIMONIALS = [
  {
    quote:
      'Neauro Vision transformed our R&D pipeline. The neural interface feels like science fiction made real.',
    author: 'Dr. Elena Vasquez',
    role: 'CTO, Nexus Dynamics',
  },
  {
    quote:
      'Cinematic UI meets brutal performance. Our team adopted it in under 48 hours.',
    author: 'Marcus Chen',
    role: 'Head of AI, Voltara Labs',
  },
  {
    quote:
      'The 3D visualization layer alone justified the investment. Unmatched depth and clarity.',
    author: 'Aria Okonkwo',
    role: 'Director of Innovation, Helix Corp',
  },
] as const

export const PRICING_PLANS = [
  {
    name: 'Starter',
    price: 49,
    description: 'For innovators exploring neural AI capabilities.',
    features: ['5K API calls/mo', 'Vision Studio access', 'Community support', '2 agents'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 199,
    description: 'Full power for teams building at scale.',
    features: [
      'Unlimited API calls',
      'Priority GPU clusters',
      '24/7 neural support',
      '20 agents',
      'Custom models',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: null,
    description: 'Dedicated infrastructure and white-glove onboarding.',
    features: [
      'Private neural mesh',
      'On-prem deployment',
      'SLA guarantees',
      'Unlimited agents',
      'Custom SLAs',
    ],
    highlighted: false,
  },
] as const

export const FAQ_ITEMS = [
  {
    question: 'What makes Neauro Vision different from other AI platforms?',
    answer:
      'We combine cinematic neural interfaces with production-grade inference pipelines — delivering both immersive UX and enterprise reliability in a single stack.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. All data is encrypted at rest and in transit using quantum-resistant protocols. Enterprise plans include private mesh deployment.',
  },
  {
    question: 'Can I integrate with existing tools?',
    answer:
      'Our Neural API supports REST, GraphQL, and WebSocket streams with SDKs for Python, TypeScript, and Go.',
  },
  {
    question: 'Do you offer a free trial?',
    answer:
      'Starter includes a 14-day full-feature trial. No credit card required to begin neural synchronization.',
  },
] as const
