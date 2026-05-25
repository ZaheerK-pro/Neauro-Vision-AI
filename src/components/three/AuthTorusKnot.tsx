import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** Wireframe knot — reads as a compact “neural node” inside the sphere */
export function AuthTorusKnot() {
  const groupRef = useRef<THREE.Group>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.x = t * 0.14
      groupRef.current.rotation.y = t * 0.2
      const pulse = 1 + Math.sin(t * 0.8) * 0.04
      groupRef.current.scale.setScalar(pulse)
    }
    if (wireRef.current) {
      wireRef.current.rotation.z = -t * 0.24
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <mesh>
        <torusKnotGeometry args={[0.32, 0.055, 160, 24]} />
        <meshStandardMaterial
          color="#93c5fd"
          emissive="#38bdf8"
          emissiveIntensity={0.22}
          metalness={0.32}
          roughness={0.26}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh ref={wireRef}>
        <torusKnotGeometry args={[0.36, 0.035, 96, 16]} />
        <meshBasicMaterial color="#e2e8f0" wireframe transparent opacity={0.18} />
      </mesh>
    </group>
  )
}
