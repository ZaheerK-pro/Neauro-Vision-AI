import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface NeuralSphereProps {
  scale?: number
  color?: string
  wireframe?: boolean
}

export function NeuralSphere({
  scale = 1,
  color = '#00d4ff',
  wireframe = true,
}: NeuralSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const linesRef = useRef<THREE.LineSegments>(null)

  const { geometry, lineGeometry } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.2, 2)
    const positions = geo.attributes.position.array as Float32Array
    const linePositions: number[] = []

    for (let i = 0; i < positions.length; i += 9) {
      const ax = positions[i]
      const ay = positions[i + 1]
      const az = positions[i + 2]
      const bx = positions[i + 3]
      const by = positions[i + 4]
      const bz = positions[i + 5]
      const cx = positions[i + 6]
      const cy = positions[i + 7]
      const cz = positions[i + 8]
      linePositions.push(ax, ay, az, bx, by, bz, bx, by, bz, cx, cy, cz, cx, cy, cz, ax, ay, az)
    }

    const lg = new THREE.BufferGeometry()
    lg.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    return { geometry: geo, lineGeometry: lg }
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.25
      meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.15
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.25
      linesRef.current.rotation.x = Math.sin(t * 0.2) * 0.15
    }
  })

  return (
    <group scale={scale}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshBasicMaterial
          color={color}
          wireframe={wireframe}
          transparent
          opacity={0.35}
        />
      </mesh>
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color={color} transparent opacity={0.6} />
      </lineSegments>
    </group>
  )
}
