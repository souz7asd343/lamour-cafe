import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls, Sparkles } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { CupModel, WoodTable, type CupVariant } from './CupModel'

type ZoomCommand = { delta: number; nonce: number } | null

type CupSceneProps = {
  mode: 'hero' | 'viewer'
  variant: CupVariant
  exploded?: boolean
  lifted?: boolean
  reduced?: boolean
  lightMode?: boolean
  autoRotate?: boolean
  onLift?: () => void
  zoomCommand?: ZoomCommand
  resetCommand?: number
}

function SoftShadow({ radius = 1.8, opacity = 0.5 }: { radius?: number; opacity?: number }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
    gradient.addColorStop(0, 'rgba(18, 8, 4, 0.62)')
    gradient.addColorStop(0.48, 'rgba(18, 8, 4, 0.4)')
    gradient.addColorStop(0.76, 'rgba(18, 8, 4, 0.12)')
    gradient.addColorStop(1, 'rgba(18, 8, 4, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 256, 256)
    const map = new THREE.CanvasTexture(canvas)
    map.colorSpace = THREE.SRGBColorSpace
    return map
  }, [])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.022, 0]} renderOrder={1}>
      <planeGeometry args={[radius * 2, radius * 2]} />
      <meshBasicMaterial map={texture ?? undefined} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  )
}

function SceneLights({ mode }: { mode: 'hero' | 'viewer' }) {
  return (
    <>
      <ambientLight intensity={mode === 'hero' ? 0.3 : 0.24} color="#f4e8d8" />
      <directionalLight
        position={[3.2, 5.2, 2.8]}
        intensity={mode === 'hero' ? 3.2 : 2.7}
        color="#ffd7a1"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-near={0.5}
        shadow-camera-far={12}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
      />
      <spotLight
        position={[-3.4, 2.4, 1.6]}
        angle={0.7}
        penumbra={1}
        intensity={mode === 'hero' ? 2.8 : 2.2}
        color="#c08b2c"
      />
      <pointLight position={[0.4, 1.4, -3]} intensity={1.4} color="#8b3a1b" />
      <pointLight position={[0, 0.4, 2.5]} intensity={0.5} color="#e0b65a" />
    </>
  )
}

function StudioEnvironment({ lightMode }: { lightMode: boolean }) {
  return (
    <Environment resolution={lightMode ? 64 : 128} frames={1}>
      <Lightformer form="rect" intensity={4.5} position={[3.5, 4.5, 2]} scale={[4, 5, 1]} color="#ffe1b8" />
      <Lightformer form="rect" intensity={2.2} position={[-3.5, 2.4, 1]} scale={[3, 4, 1]} color="#b65b33" />
      <Lightformer form="circle" intensity={2.5} position={[0, 5, -2]} scale={3} color="#f4e8d8" />
      <Lightformer form="rect" intensity={1.2} position={[0, 0.8, 4]} scale={[5, 2, 1]} color="#c08b2c" />
    </Environment>
  )
}

function HeroCamera() {
  const camera = useThree((state) => state.camera)
  useLayoutEffect(() => {
    camera.position.set(0, 2.25, 5.1)
    camera.lookAt(0, 0.82, 0)
    camera.updateProjectionMatrix()
  }, [camera])
  return null
}

function HeroRig({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()

  useFrame(({ clock }, delta) => {
    if (!group.current) return
    const time = clock.elapsedTime
    const targetY = reduced ? 0.24 : pointer.x * 0.32 + Math.sin(time * 0.22) * 0.18 + 0.2
    const targetX = reduced ? -0.04 : -pointer.y * 0.1 - 0.03
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 2.2, delta)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 2.2, delta)
    group.current.position.y = reduced ? 0 : Math.sin(time * 0.7) * 0.025
  })

  return <group ref={group}>{children}</group>
}

function ViewerRig({
  children,
  onLift,
  autoRotate,
  zoomCommand,
  resetCommand,
  cameraPosition,
}: {
  children: React.ReactNode
  onLift?: () => void
  autoRotate: boolean
  zoomCommand?: ZoomCommand
  resetCommand: number
  cameraPosition: [number, number, number]
}) {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const camera = useThree((state) => state.camera)
  const pointerStart = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (!zoomCommand || !controlsRef.current) return
    const controls = controlsRef.current
    const target = controls.target
    const offset = camera.position.clone().sub(target)
    const distance = THREE.MathUtils.clamp(offset.length() + zoomCommand.delta, 2.5, 5.7)
    offset.setLength(distance)
    camera.position.copy(target.clone().add(offset))
    controls.update()
  }, [camera, zoomCommand])

  useEffect(() => {
    if (!resetCommand || !controlsRef.current) return
    const controls = controlsRef.current
    camera.position.set(...cameraPosition)
    controls.target.set(0, 0.55, 0)
    controls.update()
  }, [camera, cameraPosition, resetCommand])

  return (
    <>
      <group
        onPointerDown={(event) => {
          pointerStart.current = { x: event.clientX, y: event.clientY }
        }}
        onPointerUp={(event) => {
          const start = pointerStart.current
          pointerStart.current = null
          if (!start) return
          const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y)
          if (distance < 7) onLift?.()
        }}
      >
        {children}
      </group>
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.055}
        minDistance={2.5}
        maxDistance={5.7}
        minPolarAngle={Math.PI / 5.5}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={autoRotate}
        autoRotateSpeed={0.45}
        target={[0, 0.55, 0]}
      />
    </>
  )
}

export function CupScene({
  mode,
  variant,
  exploded = false,
  lifted = false,
  reduced = false,
  lightMode = false,
  autoRotate = true,
  onLift,
  zoomCommand,
  resetCommand = 0,
}: CupSceneProps) {
  const { size } = useThree()
  const aspect = size.width / Math.max(size.height, 1)
  const cameraPosition: [number, number, number] =
    mode === 'hero' ? [0, 1.55, 4.7] : aspect < 0.9 ? [0, 2.1, 7.3] : [0, 1.7, 4.65]

  return (
    <>
      {mode === 'viewer' && <color attach="background" args={['#21100a']} />}
      <fog attach="fog" args={mode === 'viewer' ? ['#21100a', 6.5, 11] : ['#3b1a0f', 7, 13]} />
      <SceneLights mode={mode} />
      <StudioEnvironment lightMode={lightMode} />
      {mode === 'viewer' && <WoodTable lightMode={lightMode} />}

      {mode === 'hero' ? (
        <>
          <HeroCamera />
          <HeroRig reduced={reduced}>
          <group position={[0, 0.05, 0]} scale={0.9}>
            <CupModel variant="cup" reduced={reduced} />
          </group>
          </HeroRig>
        </>
      ) : (
        <ViewerRig
          onLift={onLift}
          autoRotate={autoRotate}
          zoomCommand={zoomCommand}
          resetCommand={resetCommand}
          cameraPosition={cameraPosition}
        >
          <group
            position={[0, 0.05, 0]}
            scale={(variant === 'pao' ? 1.06 : 1.02) * (aspect < 0.9 ? 0.76 : 1)}
          >
            <CupModel variant={variant} exploded={exploded} lifted={lifted} reduced={reduced} />
          </group>
        </ViewerRig>
      )}

      {mode === 'hero' ? (
        <SoftShadow radius={1.75} opacity={0.58} />
      ) : (
        <ContactShadows
          position={[0, 0.018, 0]}
          scale={4.6}
          blur={2.8}
          opacity={0.5}
          far={1.7}
          resolution={lightMode ? 128 : 256}
          color="#170a06"
        />
      )}

      {mode === 'viewer' && !lightMode && (
        <Sparkles count={22} scale={[3.4, 1.2, 3.4]} position={[0, 0.8, 0]} size={1.1} speed={0.18} color="#e0b65a" opacity={0.22} />
      )}

      {mode === 'viewer' && !lightMode && (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom intensity={0.32} luminanceThreshold={0.82} luminanceSmoothing={0.4} mipmapBlur />
        </EffectComposer>
      )}
    </>
  )
}
