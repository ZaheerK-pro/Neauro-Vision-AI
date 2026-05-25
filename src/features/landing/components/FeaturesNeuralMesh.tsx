export function FeaturesNeuralMesh() {
  return (
    <div className="features-mesh pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.22]"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 800"
      >
        <defs>
          <linearGradient id="mesh-grad-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="mesh-grad-red" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff1744" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff1744" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff1744" stopOpacity="0" />
          </linearGradient>
        </defs>

        {MESH_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i % 2 === 0 ? 'url(#mesh-grad-blue)' : 'url(#mesh-grad-red)'}
            strokeWidth="1"
            className="features-mesh-line"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}

        {MESH_NODES.map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="4" fill="#00d4ff" className="features-mesh-node" />
            <circle cx={cx} cy={cy} r="12" fill="none" stroke="#00d4ff" strokeWidth="0.5" opacity="0.3" />
          </g>
        ))}
      </svg>

      <div className="features-mesh-orb features-mesh-orb-a" />
      <div className="features-mesh-orb features-mesh-orb-b" />
    </div>
  )
}

const MESH_PATHS = [
  'M120,400 Q400,120 600,400 T1080,400',
  'M80,520 Q350,680 600,400 T1120,280',
  'M200,200 Q500,350 700,180 T1100,320',
  'M150,600 Q450,450 650,550 T1050,650',
  'M600,80 Q620,400 600,720',
  'M300,400 Q600,380 900,420',
]

const MESH_NODES: [number, number][] = [
  [120, 400],
  [600, 400],
  [1080, 400],
  [200, 200],
  [700, 180],
  [900, 420],
  [300, 400],
  [1050, 650],
]
