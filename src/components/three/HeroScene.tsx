import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type * as THREE from 'three'
import { NeuralSphere } from './NeuralSphere'
import { ParticleField } from './ParticleField'
import { FloatingGeometries } from './FloatingGeometries'
import { SceneLights } from './SceneLights'

export function HeroScene() {
  const groupRef = useRef<THREE.Group>(null)
  const { pointer } = useThree()

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += (pointer.x * 0.3 - groupRef.current.rotation.y) * 0.02
    groupRef.current.rotation.x += (-pointer.y * 0.15 - groupRef.current.rotation.x) * 0.02
  })

  return (
    <group ref={groupRef}>
      <SceneLights />
      <NeuralSphere scale={1.4} color="#00d4ff" />
      <FloatingGeometries />
      <ParticleField count={500} spread={10} size={0.015} />
    </group>
  )
}
