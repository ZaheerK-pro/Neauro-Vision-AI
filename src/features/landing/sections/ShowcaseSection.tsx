import { CanvasWrapper } from '@/components/three/CanvasWrapper'
import { NeuralSphere } from '@/components/three/NeuralSphere'
import { HolographicRings } from '@/components/three/HolographicRings'
import { ParticleField } from '@/components/three/ParticleField'
import { SceneLights } from '@/components/three/SceneLights'

export function ShowcaseSection() {
  return (
    <section id="showcase" className="relative min-h-screen py-24">
      <div className="absolute inset-0 bg-gradient-to-r from-deep-black via-deep-black/95 to-deep-black/70 z-10 pointer-events-none" />
      <div className="absolute inset-0 lg:left-1/3 z-0">
        <CanvasWrapper camera={{ position: [0, 0, 4], fov: 50 }}>
          <SceneLights />
          <NeuralSphere scale={1.6} color="#ff1744" />
          <HolographicRings />
          <ParticleField count={400} spread={8} color="#ff1744" />
        </CanvasWrapper>
      </div>

      <div className="relative z-20 mx-auto flex min-h-[70vh] max-w-7xl items-center px-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-electric-red mb-4">
            Interactive 3D Showcase
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-tight">
            Immersive
            <br />
            <span className="text-gradient-neon">Neural Depth</span>
          </h2>
          <p className="mt-6 font-body text-xl text-white/60 leading-relaxed">
            Experience real-time holographic visualization. Our synaptic renderer
            adapts to your gaze and context — delivering cinematic fidelity at 60fps.
          </p>
          <ul className="mt-8 space-y-3 font-mono text-sm text-neon-blue/80">
            <li>◆ Real-time particle mesh</li>
            <li>◆ Dynamic environment lighting</li>
            <li>◆ Holographic ring synchronization</li>
            <li>◆ WebGL2 shader pipelines</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
