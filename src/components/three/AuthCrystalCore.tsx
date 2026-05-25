import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** Faceted crystal core for auth scene (replaces NeuralSphere). */
export function AuthCrystalCore() {
  const groupRef = useRef<THREE.Group>(null)
  const shellRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.16
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.18
      const s = 1 + Math.sin(t * 0.9) * 0.025
      groupRef.current.scale.set(s, s, s)
    }
    if (shellRef.current) {
      shellRef.current.rotation.y = -t * 0.22
      shellRef.current.rotation.z = t * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          color="#bfdbfe"
          emissive="#22d3ee"
          emissiveIntensity={0.18}
          metalness={0.42}
          roughness={0.22}
          transparent
          opacity={0.82}
        />
      </mesh>
      <mesh ref={shellRef}>
        <octahedronGeometry args={[0.86, 0]} />
        <meshBasicMaterial color="#e2e8f0" wireframe transparent opacity={0.2} />
      </mesh>
    </group>
  )
}
