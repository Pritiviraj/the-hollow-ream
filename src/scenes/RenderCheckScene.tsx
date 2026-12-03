import { Suspense, useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Physics, RigidBody, useRapier } from '@react-three/rapier'
import type { Mesh } from 'three'
import { useDiagnosticsStore } from '../stores/useDiagnosticsStore'

/** Reads WebGL details once the renderer exists and publishes them to the store. */
function RendererProbe() {
  const gl = useThree((state) => state.gl)
  const setRenderer = useDiagnosticsStore((s) => s.setRenderer)

  useEffect(() => {
    const ctx = gl.getContext()
    const ext = ctx.getExtension('WEBGL_debug_renderer_info')
    setRenderer({
      webglVersion: ctx instanceof WebGL2RenderingContext ? 'WebGL 2' : 'WebGL 1',
      gpu: ext ? String(ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : 'Hidden by browser',
    })
  }, [gl, setRenderer])

  return null
}

/** Only mounts after the Rapier WASM module has loaded, so mounting proves physics works. */
function PhysicsProbe() {
  const { world } = useRapier()
  const setPhysicsReady = useDiagnosticsStore((s) => s.setPhysicsReady)

  useEffect(() => {
    setPhysicsReady(true)
    return () => setPhysicsReady(false)
  }, [world, setPhysicsReady])

  return null
}

/** Proves the render loop (useFrame) is running. */
function SpinningCube() {
  const ref = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.6
    ref.current.rotation.y += delta * 0.9
  })

  return (
    <mesh ref={ref} position={[-3, 1.5, 0]}>
      <boxGeometry args={[1.2, 1.2, 1.2]} />
      <meshStandardMaterial color="#6d5efc" />
    </mesh>
  )
}

/** Temporary Milestone 1 scene. It will be replaced when the maze scene is built. */
export function RenderCheckScene() {
  return (
    <>
      <RendererProbe />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 4]} intensity={1.4} />
      <SpinningCube />
      <OrbitControls makeDefault />

      <Suspense fallback={null}>
        <Physics gravity={[0, -9.81, 0]}>
          <PhysicsProbe />

          <RigidBody type="fixed" colliders="cuboid">
            <mesh position={[0, -0.25, 0]}>
              <boxGeometry args={[14, 0.5, 14]} />
              <meshStandardMaterial color="#2a2f4a" />
            </mesh>
          </RigidBody>

          <RigidBody
            position={[1, 5, 0]}
            rotation={[0.4, 0.2, 0.3]}
            restitution={0.6}
            colliders="cuboid"
          >
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#f5a623" />
            </mesh>
          </RigidBody>
        </Physics>
      </Suspense>
    </>
  )
}