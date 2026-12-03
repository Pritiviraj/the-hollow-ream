import { Canvas } from '@react-three/fiber'
import { RenderCheckScene } from '../../scenes/RenderCheckScene'

export function GameCanvas() {
  return (
    <Canvas
      camera={{ position: [6, 5, 9], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#0b0d17']} />
      <RenderCheckScene />
    </Canvas>
  )
}