import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function InfinityModel() {
  const group = useRef()
  const ring = useRef()
  const geometry = useMemo(() => {
    const points = Array.from({ length: 160 }, (_, i) => {
      const t = (i / 160) * Math.PI * 2
      const sine = Math.sin(t)
      const denominator = 1 + sine * sine
      return new THREE.Vector3(1.65 * Math.cos(t) / denominator, 1.65 * sine * Math.cos(t) / denominator, 0.34 * Math.sin(2 * t))
    })
    const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal')
    return {
      shell: new THREE.TubeGeometry(curve, 320, 0.2, 20, true),
      filament: new THREE.TubeGeometry(curve, 320, 0.012, 5, true),
    }
  }, [])
  useFrame(({ pointer, clock }) => {
    if (!group.current) return
    if (prefersReducedMotion) return
    group.current.rotation.y += 0.0025
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pointer.y * 0.16, 3, 0.016)
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.3) * 0.06
    if (ring.current) ring.current.rotation.z -= 0.0015
  })
  return <group ref={group} rotation={[0.3, -0.4, 0]}>
    <mesh geometry={geometry.shell}>
      <meshPhysicalMaterial color="#657dff" metalness={0.72} roughness={0.19} clearcoat={1} clearcoatRoughness={0.1} emissive="#161a65" emissiveIntensity={0.42} />
    </mesh>
    <mesh geometry={geometry.filament} scale={1.014}>
      <meshBasicMaterial color="#a8f3ff" transparent opacity={0.76} />
    </mesh>
    <mesh ref={ring} rotation={[1.25, 0.2, 0]}>
      <torusGeometry args={[1.82, 0.008, 8, 160]} />
      <meshBasicMaterial color="#6478ff" transparent opacity={0.4} />
    </mesh>
  </group>
}

export default function HeroScene() {
  const [active, setActive] = useState(!document.hidden)
  useEffect(() => {
    const section = document.querySelector('.hero-art-wrap')
    let inView = true
    const update = () => setActive(!document.hidden && inView)
    document.addEventListener('visibilitychange', update)
    const observer = section && 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update() }, { threshold: 0.02 }) : null
    if (section && observer) observer.observe(section)
    return () => { document.removeEventListener('visibilitychange', update); observer?.disconnect() }
  }, [])
  return <Canvas frameloop={active ? (prefersReducedMotion ? 'demand' : 'always') : 'never'} dpr={window.matchMedia('(max-width: 700px)').matches ? [1, 1] : [1, 1.5]} camera={{ position: [0, 0, 5.6], fov: 38 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
    <Suspense fallback={null}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={3.2} color="#e5eaff" />
      <pointLight position={[-3, 1, -2]} intensity={24} color="#4d65ff" distance={10} />
      <pointLight position={[3, -2, 2]} intensity={14} color="#35d5f2" distance={9} />
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.22}><InfinityModel /></Float>
      <Sparkles count={100} scale={6} size={1.7} speed={0.22} opacity={0.55} color="#9ceaff" />
    </Suspense>
  </Canvas>
}
