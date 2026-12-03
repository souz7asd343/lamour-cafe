import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { CupScene } from './CupScene'

type HeroCanvasProps = {
  reduced: boolean
  lightMode: boolean
  onReady?: () => void
}

export default function HeroCanvas({ reduced, lightMode, onReady }: HeroCanvasProps) {
  return (
    <Canvas
      className="hero-canvas"
      dpr={[1, lightMode ? 1.15 : 1.7]}
      camera={{ position: [0, 2.25, 5.1], fov: 34, near: 0.1, far: 30 }}
      shadows="percentage"
      gl={{ alpha: true, antialias: !lightMode, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        onReady?.()
      }}
      performance={{ min: 0.5 }}
      style={{ background: 'transparent' }}
      aria-label="Xícara de porcelana da L'amour Café em 3D, com café e vapor"
    >
      <Suspense fallback={null}>
        <CupScene mode="hero" variant="cup" reduced={reduced} lightMode={lightMode} />
      </Suspense>
    </Canvas>
  )
}
