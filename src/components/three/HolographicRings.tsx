import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function HolographicRings() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.z = t * 0.15
    groupRef.current.children.forEach((child, i) => {
      child.rotation.x = Math.sin(t + i) * 0.2
    })
  })

  return (
    <group ref={groupRef}>
      {[1.8, 2.4, 3.0].map((radius, i) => (
        <mesh key={radius} rotation={[Math.PI / 2 + i * 0.2, 0, 0]}>
          <torusGeometry args={[radius, 0.01, 16, 100]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#00d4ff' : '#ff1744'}
            transparent
            opacity={0.4 - i * 0.08}
          />
        </mesh>
      ))}
    </group>
  )
}
