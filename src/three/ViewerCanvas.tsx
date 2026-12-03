import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { CupScene } from './CupScene'
import type { ViewerVariant } from '../store/ui'

type ZoomCommand = { delta: number; nonce: number } | null

type ViewerCanvasProps = {
  variant: ViewerVariant
  exploded: boolean
  lifted: boolean
  reduced: boolean
  lightMode: boolean
  autoRotate: boolean
  onLift?: () => void
  zoomCommand?: ZoomCommand
  resetCommand?: number
  onReady?: () => void
}

export default function ViewerCanvas({
  variant,
  exploded,
  lifted,
  reduced,
  lightMode,
  autoRotate,
  onLift,
  zoomCommand,
  resetCommand,
  onReady,
}: ViewerCanvasProps) {
  return (
    <Canvas
      className="viewer-canvas"
      dpr={[1, lightMode ? 1.2 : 1.8]}
      camera={{ position: [0, 1.7, 4.65], fov: 34, near: 0.1, far: 30 }}
      shadows="percentage"
      gl={{ antialias: !lightMode, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor('#21100a', 1)
        onReady?.()
      }}
      performance={{ min: 0.5 }}
      aria-label={`Modelo 3D interativo: ${variant === 'cup' ? 'xícara de café' : variant === 'cappuccino' ? 'cappuccino' : variant === 'affogato' ? 'affogato' : 'pão de queijo'}. Arraste para girar e use os botões para aproximar.`}
    >
      <Suspense fallback={null}>
        <CupScene
          mode="viewer"
          variant={variant}
          exploded={exploded}
          lifted={lifted}
          reduced={reduced}
          lightMode={lightMode}
          autoRotate={autoRotate}
          onLift={onLift}
          zoomCommand={zoomCommand}
          resetCommand={resetCommand}
        />
      </Suspense>
    </Canvas>
  )
}
