import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard } from '@react-three/drei'
import * as THREE from 'three'

export type CupVariant = 'cup' | 'cappuccino' | 'affogato' | 'pao'

type CupModelProps = {
  variant: CupVariant
  exploded?: boolean
  lifted?: boolean
  reduced?: boolean
}

const cupProfile = [
  [0, 0],
  [0.38, 0],
  [0.44, 0.01],
  [0.47, 0.06],
  [0.55, 0.3],
  [0.66, 0.7],
  [0.75, 0.96],
  [0.78, 1.0],
  [0.785, 1.02],
  [0.745, 1.015],
  [0.71, 0.95],
  [0.62, 0.65],
  [0.52, 0.3],
  [0.46, 0.16],
  [0, 0.13],
]

const saucerProfile = [
  [0, 0],
  [0.55, 0],
  [0.7, 0.01],
  [0.76, 0.03],
  [1.12, 0.04],
  [1.34, 0.11],
  [1.4, 0.17],
  [1.36, 0.2],
  [1.26, 0.15],
  [1.06, 0.09],
  [0.76, 0.075],
  [0.66, 0.04],
  [0, 0.04],
]

const glassProfile = [
  [0, 0],
  [0.34, 0],
  [0.38, 0.02],
  [0.4, 0.1],
  [0.47, 0.35],
  [0.56, 0.8],
  [0.6, 1.02],
  [0.615, 1.06],
  [0.575, 1.06],
  [0.54, 0.85],
  [0.45, 0.42],
  [0.36, 0.16],
  [0, 0.12],
]

function toPoints(profile: number[][]) {
  return profile.map(([x, y]) => new THREE.Vector2(x, y))
}

function useWoodTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    const gradient = ctx.createLinearGradient(0, 0, 512, 512)
    gradient.addColorStop(0, '#2a150d')
    gradient.addColorStop(0.45, '#3d1e12')
    gradient.addColorStop(1, '#1e0e08')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 512, 512)
    let seed = 4
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    for (let i = 0; i < 110; i += 1) {
      const y = random() * 512
      ctx.beginPath()
      ctx.moveTo(0, y)
      for (let x = 0; x <= 512; x += 16) {
        ctx.lineTo(x, y + Math.sin(x * 0.02 + i) * 4 + (random() - 0.5) * 5)
      }
      ctx.strokeStyle = `rgba(${random() > 0.5 ? '210,150,95' : '18,8,5'},${0.018 + random() * 0.045})`
      ctx.lineWidth = 0.6 + random() * 1.8
      ctx.stroke()
    }
    for (let i = 0; i < 1400; i += 1) {
      ctx.fillStyle = `rgba(255,220,180,${random() * 0.028})`
      ctx.fillRect(random() * 512, random() * 512, 1, 1)
    }
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(1.4, 1.4)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
}

function useTableAlpha() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, 256, 256)
    const gradient = ctx.createRadialGradient(128, 128, 10, 128, 128, 126)
    gradient.addColorStop(0, '#fff')
    gradient.addColorStop(0.3, '#fff')
    gradient.addColorStop(0.42, 'rgba(255,255,255,0.62)')
    gradient.addColorStop(0.5, '#000')
    gradient.addColorStop(1, '#000')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(128, 128, 126, 0, Math.PI * 2)
    ctx.fill()
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.NoColorSpace
    return texture
  }, [])
}

function useSteamTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    ctx.clearRect(0, 0, 128, 256)
    for (let i = 0; i < 8; i += 1) {
      const x = 64 + Math.sin(i * 1.7) * 20
      const y = 38 + i * 24
      const radius = 22 + i * 4
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
      gradient.addColorStop(0, `rgba(255,245,230,${0.08 - i * 0.006})`)
      gradient.addColorStop(0.45, `rgba(255,240,220,${0.045 - i * 0.003})`)
      gradient.addColorStop(1, 'rgba(255,240,220,0)')
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.ellipse(x, y, radius * 0.62, radius, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
}

const coffeeVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const coffeeFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float ripple = sin(r * 26.0 - uTime * 1.1) * 0.5 + 0.5;
    float swirl = noise(p * 4.5 + vec2(uTime * 0.06, -uTime * 0.04));
    float edge = smoothstep(0.42, 1.0, r);
    float film = smoothstep(0.3, 0.9, swirl * 0.7 + ripple * 0.25);

    vec3 deep = vec3(0.12, 0.055, 0.022);
    vec3 amber = vec3(0.34, 0.15, 0.055);
    vec3 crema = vec3(0.62, 0.37, 0.18);
    vec3 color = mix(deep, amber, edge * 0.72 + swirl * 0.16);
    color = mix(color, crema, film * 0.33);

    float highlight = pow(max(0.0, 1.0 - abs(r - 0.36) * 3.2), 6.0);
    color += vec3(0.78, 0.52, 0.24) * highlight * 0.18;

    float grain = hash(floor(vUv * 900.0));
    color += (grain - 0.5) * 0.018;
    gl_FragColor = vec4(color, 1.0);
  }
`

const foamFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(113.34, 446.21));
    p += dot(p, p + 32.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float bubbles = hash(floor(vUv * 55.0));
    float swirl = sin(p.x * 8.0 + p.y * 6.0 + uTime * 0.08) * 0.5 + 0.5;
    vec3 cream = vec3(0.78, 0.6, 0.4);
    vec3 foam = vec3(0.92, 0.82, 0.68);
    vec3 cocoa = vec3(0.18, 0.08, 0.035);
    vec3 color = mix(cream, foam, 0.45 + swirl * 0.28);
    float dust = smoothstep(0.76, 0.94, hash(floor(vUv * 150.0))) * smoothstep(0.25, 0.9, swirl);
    color = mix(color, cocoa, dust * 0.52);
    float edge = smoothstep(0.86, 1.0, r);
    color = mix(color, cream * 0.82, edge * 0.4);
    color += (bubbles - 0.5) * 0.018;
    gl_FragColor = vec4(color, 1.0);
  }
`

function CoffeeSurface({ variant }: { variant: 'cup' | 'cappuccino' }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame(({ clock }) => {
    if (materialRef.current) materialRef.current.uniforms.uTime.value = clock.elapsedTime
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[0.665, 72]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={coffeeVertex}
        fragmentShader={variant === 'cappuccino' ? foamFragment : coffeeFragment}
        toneMapped={false}
      />
    </mesh>
  )
}

function CocoaDust() {
  const positions = useMemo(() => {
    const values = new Float32Array(90 * 3)
    let seed = 9
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    for (let i = 0; i < 90; i += 1) {
      const angle = random() * Math.PI * 2
      const radius = Math.sqrt(random()) * 0.65
      values[i * 3] = Math.cos(angle) * radius
      values[i * 3 + 1] = 0.005 + random() * 0.005
      values[i * 3 + 2] = Math.sin(angle) * radius
    }
    return values
  }, [])

  return (
    <points position={[0, 0.006, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#4a2915" size={0.018} sizeAttenuation transparent opacity={0.75} />
    </points>
  )
}

function GoldRim({ y, radius, tube = 0.012 }: { y: number; radius: number; tube?: number }) {
  return (
    <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <torusGeometry args={[radius, tube, 10, 80]} />
      <meshStandardMaterial color="#C08B2C" metalness={0.9} roughness={0.24} envMapIntensity={1.4} />
    </mesh>
  )
}

function CupShell() {
  const cupGeometry = useMemo(() => new THREE.LatheGeometry(toPoints(cupProfile), 96), [])
  const handleGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.745, 0.79, 0),
      new THREE.Vector3(1.07, 0.86, 0),
      new THREE.Vector3(1.2, 0.58, 0),
      new THREE.Vector3(1.05, 0.34, 0),
      new THREE.Vector3(0.72, 0.33, 0),
    ])
    return new THREE.TubeGeometry(curve, 34, 0.052, 12, false)
  }, [])

  return (
    <group>
      <mesh geometry={cupGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#F7EEE2"
          roughness={0.35}
          metalness={0}
          clearcoat={0.38}
          clearcoatRoughness={0.32}
          sheen={0.16}
          sheenColor="#fff4e4"
          envMapIntensity={0.72}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={handleGeometry} castShadow>
        <meshPhysicalMaterial
          color="#F7EEE2"
          roughness={0.35}
          metalness={0}
          clearcoat={0.38}
          clearcoatRoughness={0.32}
          envMapIntensity={0.72}
        />
      </mesh>
      <GoldRim y={1.012} radius={0.781} tube={0.013} />
      <GoldRim y={0.025} radius={0.405} tube={0.01} />
      <mesh position={[0, 0.93, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.748, 0.0035, 6, 64]} />
        <meshStandardMaterial color="#C08B2C" metalness={0.7} roughness={0.3} transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

function Saucer({ y = 0.01 }: { y?: number }) {
  const geometry = useMemo(() => new THREE.LatheGeometry(toPoints(saucerProfile), 96), [])
  return (
    <group position={[0, y, 0]} scale={[1.04, 1, 0.96]}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#F7EEE2"
          roughness={0.35}
          metalness={0}
          clearcoat={0.34}
          clearcoatRoughness={0.3}
          envMapIntensity={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>
      <GoldRim y={0.172} radius={1.375} tube={0.01} />
      <mesh position={[0, 0.055, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.67, 0.005, 6, 64]} />
        <meshStandardMaterial color="#C08B2C" metalness={0.65} roughness={0.32} transparent opacity={0.38} />
      </mesh>
    </group>
  )
}

function Steam({ reduced }: { reduced: boolean }) {
  const texture = useSteamTexture()
  const refs = useRef<(THREE.Group | null)[]>([])
  const plumes = useMemo(
    () =>
      Array.from({ length: 5 }, (_, index) => ({
        x: (index - 2) * 0.12 + (Math.random() - 0.5) * 0.04,
        z: (Math.random() - 0.5) * 0.16,
        speed: 0.055 + Math.random() * 0.025,
        phase: Math.random(),
        sway: 0.05 + Math.random() * 0.05,
      })),
    [],
  )

  useFrame(({ clock }) => {
    const time = clock.elapsedTime
    if (reduced) {
      plumes.forEach((plume, index) => {
        const group = refs.current[index]
        if (!group) return
        group.position.set(plume.x, 1.28 + plume.phase * 0.35, plume.z)
        group.scale.setScalar(0.85)
        let mesh: THREE.Mesh | null = null
        group.traverse((child) => {
          if (!mesh && (child as THREE.Mesh).isMesh) mesh = child as THREE.Mesh
        })
        if (!mesh) return
        const material = (mesh as THREE.Mesh).material as THREE.MeshBasicMaterial
        material.opacity = 0.12
      })
      return
    }
    plumes.forEach((plume, index) => {
      const group = refs.current[index]
      if (!group) return
      const life = (time * plume.speed + plume.phase) % 1
      group.position.set(
        plume.x + Math.sin(time * 0.55 + plume.phase * 9) * plume.sway,
        1.04 + life * 1.4,
        plume.z + Math.cos(time * 0.42 + plume.phase * 6) * plume.sway,
      )
      const scale = 0.52 + life * 0.85
      group.scale.setScalar(scale)
      group.rotation.z = Math.sin(time * 0.35 + plume.phase * 8) * 0.22
      let mesh: THREE.Mesh | null = null
      group.traverse((child) => {
        if (!mesh && (child as THREE.Mesh).isMesh) mesh = child as THREE.Mesh
      })
      if (!mesh) return
      const material = (mesh as THREE.Mesh).material as THREE.MeshBasicMaterial
      material.opacity = Math.sin(life * Math.PI) * 0.22
    })
  })

  if (!texture) return null

  return (
    <group>
      {plumes.map((plume, index) => (
        <Billboard
          key={index}
          ref={(node) => {
            refs.current[index] = node
          }}
          position={[plume.x, 1.06, plume.z]}
        >
          <mesh>
            <planeGeometry args={[0.34, 0.9]} />
            <meshBasicMaterial
              map={texture}
              transparent
              opacity={0}
              depthWrite={false}
              color="#f0ddc7"
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </mesh>
        </Billboard>
      ))}
    </group>
  )
}

function AffogatoModel() {
  const glassGeometry = useMemo(() => new THREE.LatheGeometry(toPoints(glassProfile), 64), [])
  return (
    <group>
      <group position={[0, 0.08, 0]}>
        <mesh geometry={glassGeometry} castShadow>
          <meshPhysicalMaterial
            color="#F9F4EA"
            roughness={0.08}
            metalness={0}
            transmission={0.72}
            thickness={0.35}
            ior={1.46}
            transparent
            opacity={0.58}
            side={THREE.DoubleSide}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh position={[0, 0.46, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.46, 48]} />
          <meshPhysicalMaterial color="#3A1F0E" roughness={0.18} metalness={0.08} clearcoat={0.9} />
        </mesh>
        <mesh position={[0, 0.65, 0]} castShadow>
          <sphereGeometry args={[0.27, 32, 24]} />
          <meshStandardMaterial color="#F2E2C5" roughness={0.72} />
        </mesh>
        <mesh position={[0.13, 0.81, 0.04]} castShadow>
          <sphereGeometry args={[0.16, 24, 18]} />
          <meshStandardMaterial color="#FFF1D6" roughness={0.8} />
        </mesh>
        <mesh position={[-0.12, 0.82, -0.02]} castShadow>
          <sphereGeometry args={[0.13, 24, 18]} />
          <meshStandardMaterial color="#EBD6B3" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.86, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.18, 24]} />
          <meshStandardMaterial color="#5A2E18" roughness={0.4} />
        </mesh>
      </group>
    </group>
  )
}

function PaoDeQueijoModel({ exploded }: { exploded: boolean }) {
  const breadGeometry = useMemo(() => {
    const geometry = new THREE.IcosahedronGeometry(0.27, 5)
    const position = geometry.attributes.position
    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i)
      const y = position.getY(i)
      const z = position.getZ(i)
      const noise =
        1 +
        Math.sin(x * 14 + 2.1) * 0.055 +
        Math.sin(y * 17 - 0.7) * 0.05 +
        Math.sin(z * 15 + 1.4) * 0.04
      position.setXYZ(i, x * noise, y * noise * 0.82, z * noise)
    }
    geometry.computeVertexNormals()
    return geometry
  }, [])

  const breads = [
    { position: [-0.25, 0.22, 0.06], rotation: [0.2, 0.4, -0.1] },
    { position: [0.23, 0.2, -0.12], rotation: [-0.1, 1.1, 0.2] },
    { position: [0.02, 0.22, 0.25], rotation: [0.35, 2.3, 0.1] },
  ] as const

  return (
    <group>
      <group position={[0, 0.06, 0]}>
        {breads.map((bread, index) => (
          <mesh
            key={index}
            geometry={breadGeometry}
            position={[bread.position[0], bread.position[1] + (exploded ? 0.28 + index * 0.04 : 0), bread.position[2]]}
            rotation={[bread.rotation[0], bread.rotation[1], bread.rotation[2]]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#C58B3D" roughness={0.58} metalness={0.02} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export function CupModel({ variant, exploded = false, lifted = false, reduced = false }: CupModelProps) {
  const cupRef = useRef<THREE.Group>(null)
  const liquidRef = useRef<THREE.Group>(null)
  const saucerRef = useRef<THREE.Group>(null)
  const tiltRef = useRef<THREE.Group>(null)

  useEffect(() => {
    if (!cupRef.current) return
    cupRef.current.position.y = 0.08
  }, [])

  useFrame((_state, delta) => {
    const cup = cupRef.current
    const liquid = liquidRef.current
    const saucer = saucerRef.current
    const tilt = tiltRef.current
    if (!cup || !liquid || !saucer || !tilt) return

    const targetCupY = 0.08 + (exploded ? 0.38 : 0) + (lifted ? 0.16 : 0)
    const targetLiquidY = 0.92 + (exploded ? 0.72 : 0)
    const targetSaucerY = 0.01 - (exploded ? 0.18 : 0)
    const targetTiltZ = lifted ? -0.11 : 0
    const targetTiltX = lifted ? 0.06 : 0
    cup.position.y = THREE.MathUtils.damp(cup.position.y, targetCupY, 5, delta)
    liquid.position.y = THREE.MathUtils.damp(liquid.position.y, targetLiquidY, 5, delta)
    saucer.position.y = THREE.MathUtils.damp(saucer.position.y, targetSaucerY, 5, delta)
    tilt.rotation.z = THREE.MathUtils.damp(tilt.rotation.z, targetTiltZ, 4.5, delta)
    tilt.rotation.x = THREE.MathUtils.damp(tilt.rotation.x, targetTiltX, 4.5, delta)
  })

  return (
    <group>
      <group ref={saucerRef}>
        <Saucer />
      </group>

      <group ref={tiltRef}>
        <group ref={cupRef} scale={[1.035, 1, 0.965]}>
          {variant === 'affogato' ? (
            <AffogatoModel />
          ) : variant === 'pao' ? (
            <PaoDeQueijoModel exploded={exploded} />
          ) : (
            <>
              <CupShell />
              <group ref={liquidRef} position={[0, 0.92, 0]}>
                <CoffeeSurface variant={variant === 'cappuccino' ? 'cappuccino' : 'cup'} />
                {variant === 'cappuccino' && <CocoaDust />}
              </group>
            </>
          )}
        </group>
      </group>

      {(variant === 'cup' || variant === 'cappuccino') && !exploded && <Steam reduced={reduced} />}
    </group>
  )
}

export function WoodTable({ lightMode = false }: { lightMode?: boolean }) {
  const texture = useWoodTexture()
  const alpha = useTableAlpha()
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[3.9, 96]} />
        <meshStandardMaterial
          map={texture ?? undefined}
          alphaMap={alpha ?? undefined}
          color="#6e4a32"
          roughness={0.58}
          metalness={0.05}
          envMapIntensity={0.55}
          transparent
          depthWrite={false}
          dithering={!lightMode}
        />
      </mesh>
    </group>
  )
}
