import { useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Bounds, Center, Environment, Float, MeshTransmissionMaterial, RoundedBox, useTexture } from '@react-three/drei'
import * as THREE from 'three'

function GlassTile() {
  const tilt = useRef<THREE.Group>(null)
  const logoMark = useTexture('/brand/logo-mark.png')
  const glow = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const context = canvas.getContext('2d')
    if (!context) return null
    const gradient = context.createRadialGradient(128, 128, 4, 128, 128, 128)
    gradient.addColorStop(0, 'rgba(41, 192, 238, 0.52)')
    gradient.addColorStop(0.42, 'rgba(41, 192, 238, 0.18)')
    gradient.addColorStop(1, 'rgba(41, 192, 238, 0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, 256, 256)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
  const rings = useRef<THREE.Group>(null)

  useFrame(({ pointer }, delta) => {
    if (tilt.current) {
      const maxTilt = THREE.MathUtils.degToRad(15)
      tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, -pointer.y * maxTilt, 4.5, delta)
      tilt.current.rotation.y = THREE.MathUtils.damp(tilt.current.rotation.y, pointer.x * maxTilt, 4.5, delta)
    }
    if (rings.current) {
      rings.current.rotation.z += delta * 0.055
      rings.current.rotation.x += delta * 0.008
    }
  })

  return (
    <group ref={tilt}>
      {glow && (
        <mesh position={[0, 0, -0.52]} scale={[4.4, 4.4, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={glow} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      )}
      <group ref={rings} position={[0, 0, -0.26]}>
        <mesh rotation={[0.12, 0.08, 0]}>
          <torusGeometry args={[1.66, 0.006, 5, 180]} />
          <meshBasicMaterial color="#65e6ff" transparent opacity={0.54} />
        </mesh>
        <mesh rotation={[1.04, 0.16, 0.35]}>
          <torusGeometry args={[1.82, 0.005, 5, 180]} />
          <meshBasicMaterial color="#36aede" transparent opacity={0.38} />
        </mesh>
      </group>
      <Float speed={1.15} rotationIntensity={0.035} floatIntensity={0.11}>
        <group>
          <RoundedBox args={[2.4, 2.4, 0.25]} radius={0.25} smoothness={8} castShadow receiveShadow>
            <MeshTransmissionMaterial
              color="#c4f5ff"
              transmission={1}
              thickness={0.5}
              roughness={0.15}
              chromaticAberration={0.03}
              resolution={256}
              samples={4}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.132]}>
            <planeGeometry args={[1.68, 1.6]} />
            <meshBasicMaterial map={logoMark} transparent toneMapped={false} depthWrite={false} />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

export function LogoArrow3D({ fallback }: { fallback: ReactNode }) {
  return (
    <Canvas
      className="hero__logo-canvas"
      camera={{ position: [0, 0, 7], fov: 35 }}
      dpr={[1, 1.5]}
      fallback={fallback}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent', overflow: 'visible' }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 6]} intensity={1.8} color="#e0fbff" />
      <pointLight position={[-3, 1.5, 2]} intensity={2.1} color="#29c0ee" />
      <pointLight position={[2, -3, -1]} intensity={0.9} color="#1a82c4" />
      <Environment preset="city" />
      <Bounds fit clip margin={1.4}>
        <Center>
          <GlassTile />
        </Center>
      </Bounds>
    </Canvas>
  )
}
