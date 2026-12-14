import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, MeshDistortMaterial, Sphere, Environment } from '@react-three/drei'
import { useRef } from 'react'

function Core() {
  const mesh = useRef()
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * .16
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * .22) * .12
    }
  })
  return <Float speed={1.25} rotationIntensity={.22} floatIntensity={.42}>
    <Sphere ref={mesh} args={[1.22, 96, 96]} scale={1.1}>
      <MeshDistortMaterial color="#7652ff" emissive="#24105d" emissiveIntensity={1.5} roughness={.18} metalness={.62} distort={.34} speed={1.8} />
    </Sphere>
    <mesh rotation={[Math.PI / 2.5, .2, .25]} scale={[1.75, 1.75, .035]}>
      <torusGeometry args={[1, .012, 12, 160]} />
      <meshBasicMaterial color="#32c8ff" transparent opacity={.8} />
    </mesh>
    <mesh rotation={[.5, .7, 1.1]} scale={[2.02, 2.02, .025]}>
      <torusGeometry args={[1, .006, 8, 160]} />
      <meshBasicMaterial color="#a78bfa" transparent opacity={.65} />
    </mesh>
  </Float>
}

export default function HeroScene() {
  return <div className="hero-scene">
    <Canvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.6]}>
      <ambientLight intensity={1.1} />
      <pointLight position={[3, 3, 4]} intensity={35} color="#7c4dff" />
      <pointLight position={[-3, -2, 2]} intensity={22} color="#1daeff" />
      <Core />
      <Sparkles count={95} scale={5.5} size={2.2} speed={.25} color="#8c8aff" />
      <Environment preset="night" />
    </Canvas>
    <div className="scene-caption"><span className="pulse-dot" /> NEXUS CORE / ACTIVE</div>
  </div>
}
