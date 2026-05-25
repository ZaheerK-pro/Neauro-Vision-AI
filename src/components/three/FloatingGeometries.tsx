import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

const shapes = [
  { geo: 'box', pos: [-2.5, 1, -1] as [number, number, number], color: '#00d4ff' },
  { geo: 'octahedron', pos: [2.8, -0.5, 0] as [number, number, number], color: '#ff1744' },
  { geo: 'tetrahedron', pos: [0, 2, -2] as [number, number, number], color: '#00d4ff' },
] as const

export function FloatingGeometries() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {shapes.map(({ geo, pos, color }, i) => (
        <Float key={geo} speed={1.5 + i * 0.3} rotationIntensity={0.4} floatIntensity={0.6}>
          <mesh position={pos}>
            {geo === 'box' && <boxGeometry args={[0.5, 0.5, 0.5]} />}
            {geo === 'octahedron' && <octahedronGeometry args={[0.4]} />}
            {geo === 'tetrahedron' && <tetrahedronGeometry args={[0.45]} />}
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.4}
              wireframe
              transparent
              opacity={0.7}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}
