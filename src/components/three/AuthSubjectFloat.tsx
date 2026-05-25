import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import type * as THREE from 'three'

/** Slow vertical float on the core neural shape */
export function AuthSubjectFloat({ children }: { children: ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((s) => {
    if (!ref.current) return
    const t = s.clock.elapsedTime
    ref.current.position.y = Math.sin(t * 0.33) * 0.032
  })
  return <group ref={ref}>{children}</group>
}
