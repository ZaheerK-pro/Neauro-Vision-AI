import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/** Thin orbit rings — single cool hue, no red/blue split */
export function AuthOrbitalRings() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = t * 0.055
    groupRef.current.rotation.x = Math.sin(t * 0.12) * 0.09
    groupRef.current.children.forEach((child, i) => {
      const speeds = [0.16, -0.12, 0.09]
      child.rotation.z = t * speeds[i]
    })
  })

  const rings = [
    { radius: 1.2, tilt: 0.2, opacity: 0.35, color: '#cbd5e1' },
    { radius: 1.7, tilt: -0.4, opacity: 0.22, color: '#7dd3fc' },
    { radius: 2.2, tilt: 0.55, opacity: 0.14, color: '#94a3b8' },
  ] as const

  return (
    <group ref={groupRef}>
      {rings.map(({ radius, tilt, opacity, color }) => (
        <mesh key={radius} rotation={[Math.PI / 2 + tilt, tilt * 0.6, 0]}>
          <torusGeometry args={[radius, 0.0085, 10, 120]} />
          <meshBasicMaterial color={color} transparent opacity={opacity} />
        </mesh>
      ))}
    </group>
  )
}
