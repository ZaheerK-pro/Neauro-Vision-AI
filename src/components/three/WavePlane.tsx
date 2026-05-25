import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { waveVertexShader, waveFragmentShader } from '@/shaders/waveShader'

interface WavePlaneProps {
  /** Deep base (default: cool void) */
  colorA?: string
  /** Highlight drift (default: muted teal — no red) */
  colorB?: string
}

export function WavePlane({
  colorA = '#050b14',
  colorB = '#134e6a',
}: WavePlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const uniforms = useRef({
    uTime: { value: 0 },
    uColorA: { value: new THREE.Color(colorA) },
    uColorB: { value: new THREE.Color(colorB) },
  })

  useFrame((state) => {
    uniforms.current.uTime.value = state.clock.elapsedTime
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -2]} scale={[6, 4, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        vertexShader={waveVertexShader}
        fragmentShader={waveFragmentShader}
        uniforms={uniforms.current}
        transparent
      />
    </mesh>
  )
}
