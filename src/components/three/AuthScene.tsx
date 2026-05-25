import { AuthCameraRig } from './AuthCameraRig'
import { AuthOrbitalRings } from './AuthOrbitalRings'
import { AuthParticleLayer } from './AuthParticleLayer'
import { AuthSceneLights } from './AuthSceneLights'
import { AuthSubjectFloat } from './AuthSubjectFloat'
import { AuthTorusKnot } from './AuthTorusKnot'
import { AuthCrystalCore } from './AuthCrystalCore'
import { WavePlane } from './WavePlane'

/** Login/signup canvas: slate–teal palette, orbit + neural core + soft camera */
export function AuthScene() {
  return (
    <>
      <AuthCameraRig />
      <AuthSceneLights />
      <WavePlane colorA="#020812" colorB="#0f3f56" />
      <AuthParticleLayer />
      <AuthOrbitalRings />
      <AuthSubjectFloat>
        <group position={[0, 0, 0]}>
          <AuthCrystalCore />
          <AuthTorusKnot />
        </group>
      </AuthSubjectFloat>
    </>
  )
}
