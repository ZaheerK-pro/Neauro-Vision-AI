import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'

/** Gentle idle drift so the auth 3D feels alive without extra geometry */
export function AuthCameraRig() {
  const { camera } = useThree()
  const base = useRef<{ x: number; y: number; z: number } | null>(null)
  const target = useRef({ x: 0, y: 0, z: 0 })

  useFrame((state) => {
    if (base.current === null) {
      base.current = { x: camera.position.x, y: camera.position.y, z: camera.position.z }
    }
    const t = state.clock.elapsedTime
    const { x, y, z } = base.current
    target.current.x = x + Math.sin(t * 0.08) * 0.045
    target.current.y = y + Math.sin(t * 0.12) * 0.03
    target.current.z = z + Math.sin(t * 0.06) * 0.018
    camera.position.x += (target.current.x - camera.position.x) * 0.03
    camera.position.y += (target.current.y - camera.position.y) * 0.03
    camera.position.z += (target.current.z - camera.position.z) * 0.03
    camera.lookAt(0, 0, 0)
  })

  return null
}
