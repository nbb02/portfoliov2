import { Suspense, useEffect, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, useGLTF, Float } from "@react-three/drei"
import type { GLTF } from "three-stdlib"
import * as THREE from "three"
import { useInView } from "./useInView"
import FallbackEnvironment from "./hero/FallbackEnvironment"
const modelUrl = "/assets/rubiks_cube/rubiks_cube/rubiks_cube.glb"

function ReadySignal({ onReady }: { onReady?: (ready: boolean) => void }) {
  const fired = useRef(false)
  useEffect(() => {
    fired.current = false
  }, [])
  useFrame(() => {
    if (fired.current) return
    fired.current = true
    onReady?.(true)
  })
  return null
}

export default function Rubiks({
  onReady,
}: {
  onReady?: (ready: boolean) => void
}) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const inView = useInView(wrapperRef, "50% 0px")
  const near = useInView(wrapperRef, "250% 0px", true)

  function RubiksModel() {
    const gltf = useGLTF(modelUrl) as GLTF
    const { scene } = gltf
    const ref = useRef<THREE.Object3D>(null)

    const rotSpeed = { x: 0.2, y: 0.8, z: 0.15 }

    useFrame((_, delta) => {
      if (ref.current) {
        ref.current.rotation.x += delta * rotSpeed.x
        ref.current.rotation.y += delta * rotSpeed.y
        ref.current.rotation.z += delta * rotSpeed.z
      }
    })

    return <primitive ref={ref} object={scene} dispose={null} />
  }

  return (
    <div ref={wrapperRef} className="h-full w-full">
      {near && (
        <Canvas
          camera={{ position: [0, 40, 5], fov: 20 }}
          dpr={[1, 1.5]}
          style={{ background: "transparent" }}
          gl={{ alpha: true, antialias: true }}
          frameloop={inView ? "always" : "never"}
        >
        <hemisphereLight args={[0xffffff, 0x64748b, 0.85]} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 8, 6]} intensity={1.5} />
        <directionalLight position={[-5, -2, 4]} intensity={0.6} />

        <Suspense fallback={null}>
          <Float speed={1.05} rotationIntensity={0.4} floatIntensity={0.8}>
            <RubiksModel />
          </Float>
          <ReadySignal onReady={onReady} />
        </Suspense>
        <FallbackEnvironment />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1.1}
        />
        </Canvas>
      )}
    </div>
  )
}
