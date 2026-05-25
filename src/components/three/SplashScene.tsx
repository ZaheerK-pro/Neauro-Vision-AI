import { NeuralSphere } from './NeuralSphere'
import { ParticleField } from './ParticleField'
import { HolographicRings } from './HolographicRings'
import { SceneLights } from './SceneLights'

export function SplashScene() {
  return (
    <>
      <SceneLights />
      <NeuralSphere scale={1.1} />
      <HolographicRings />
      <ParticleField count={600} spread={6} />
    </>
  )
}
