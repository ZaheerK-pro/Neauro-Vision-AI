import { Suspense, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'

interface CanvasWrapperProps {
  children: ReactNode
  className?: string
  camera?: { position: [number, number, number]; fov?: number }
  dpr?: [number, number]
}

export function CanvasWrapper({
  children,
  className = '',
  camera = { position: [0, 0, 5], fov: 50 },
  dpr = [1, 1.5],
}: CanvasWrapperProps) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={camera}
        dpr={dpr}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {children}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}
