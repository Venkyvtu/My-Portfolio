import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const compactViewport = typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches

function InfinityModel({ scrollRef }) {
  const group = useRef()
  const sculpture = useRef()
  const geometry = useMemo(() => {
    const points = Array.from({ length: 160 }, (_, i) => {
      const t = (i / 160) * Math.PI * 2
      return new THREE.Vector3(1.58 * Math.cos(t), 1.08 * Math.sin(2 * t), 0.34 * Math.sin(t))
    })
    const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal')
    return {
      shell: new THREE.TubeGeometry(curve, compactViewport ? 240 : 360, 0.19, compactViewport ? 16 : 24, true),
      filament: new THREE.TubeGeometry(curve, compactViewport ? 200 : 360, 0.009, 5, true),
    }
  }, [])
  useEffect(() => {
    if (!sculpture.current || prefersReducedMotion) return
    const reveal = gsap.timeline({ defaults: { ease: 'power3.out' } })
    reveal.fromTo(sculpture.current.scale, { x: 0.76, y: 0.76, z: 0.76 }, { x: 1, y: 1, z: 1, duration: 3.1 })
      .fromTo(sculpture.current.rotation, { x: 0.48, y: -0.8 }, { x: 0.12, y: -0.24, duration: 3.6 }, 0)
    return () => reveal.kill()
  }, [])
  useFrame(({ pointer, clock }) => {
    if (!group.current || !sculpture.current) return
    if (prefersReducedMotion) return
    const progress = scrollRef.current
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, -progress * 0.32, 1.8, 0.016)
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, 1 - progress * 0.075, 1.8, 0.016))
    sculpture.current.rotation.y = THREE.MathUtils.damp(sculpture.current.rotation.y, -0.24 + pointer.x * 0.23 + Math.sin(clock.elapsedTime * 0.12) * 0.08, 2.4, 0.016)
    sculpture.current.rotation.x = THREE.MathUtils.damp(sculpture.current.rotation.x, 0.12 + pointer.y * 0.16, 2.4, 0.016)
    sculpture.current.rotation.z = THREE.MathUtils.damp(sculpture.current.rotation.z, Math.sin(clock.elapsedTime * 0.2) * 0.025, 2, 0.016)
  })
  return <group ref={group}>
    <group ref={sculpture} rotation={[0.12, -0.24, 0]}>
    <mesh geometry={geometry.shell}>
      <meshPhysicalMaterial color="#aab2c4" metalness={0.94} roughness={0.23} clearcoat={0.5} clearcoatRoughness={0.22} anisotropy={0.62} anisotropyRotation={0.1} emissive="#101522" emissiveIntensity={0.08} />
    </mesh>
    <mesh geometry={geometry.filament} scale={1.008}>
      <meshBasicMaterial color="#e4eaff" transparent opacity={0.22} />
    </mesh>
    </group>
  </group>
}

function CameraRig({ active }) {
  const camera = useThree(state => state.camera)
  const dolly = useRef(null)
  useEffect(() => {
    let introSeen = false
    try { introSeen = sessionStorage.getItem('vb-intro-seen') === '1' } catch {}
    if (!prefersReducedMotion && !introSeen) {
      camera.position.set(0.16, 0.08, 7.4)
      camera.lookAt(0, 0, 0)
      dolly.current = gsap.to(camera.position, { z: 5.65, x: 0, y: 0, duration: 4.2, ease: 'power3.inOut', paused: !active })
    } else {
      camera.position.set(0, 0, 5.65)
      camera.lookAt(0, 0, 0)
    }
    const skip = () => dolly.current?.progress(1).pause()
    window.addEventListener('vb-portfolio:intro-skip', skip)
    return () => { window.removeEventListener('vb-portfolio:intro-skip', skip); dolly.current?.kill(); dolly.current = null }
  }, [camera])
  useEffect(() => { if (active) dolly.current?.resume(); else dolly.current?.pause() }, [active])
  useFrame(({ pointer }, delta) => {
    if (!active || prefersReducedMotion) return
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.12, 1.6, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.08, 1.6, delta)
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroScene() {
  const [active, setActive] = useState(!document.hidden)
  const scrollRef = useRef(0)
  useEffect(() => {
    const section = document.querySelector('.hero-art-wrap')
    let inView = true
    const update = () => setActive(!document.hidden && inView)
    const updateParallax = () => {
      const hero = document.querySelector('.hero')
      if (!hero) return
      const bounds = hero.getBoundingClientRect()
      scrollRef.current = THREE.MathUtils.clamp(-bounds.top / Math.max(bounds.height, 1), 0, 1)
    }
    document.addEventListener('visibilitychange', update)
    window.addEventListener('scroll', updateParallax, { passive: true })
    updateParallax()
    const observer = section && 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update() }, { threshold: 0.02 }) : null
    if (section && observer) observer.observe(section)
    return () => { document.removeEventListener('visibilitychange', update); window.removeEventListener('scroll', updateParallax); observer?.disconnect() }
  }, [])
  return <Canvas frameloop={active ? (prefersReducedMotion ? 'demand' : 'always') : 'never'} dpr={compactViewport ? [1, 1] : [1, 1.4]} camera={{ position: [0, 0, 5.65], fov: 38 }} gl={{ alpha: true, antialias: !compactViewport, powerPreference: 'low-power', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}>
    <Suspense fallback={null}>
      <CameraRig active={active} />
      <Environment resolution={compactViewport ? 64 : 128} frames={1} background={false}>
        <Lightformer form="rect" intensity={5.2} color="#dce6f5" position={[-4, 2.4, 2]} rotation={[0, 0, Math.PI / 5]} scale={[3.6, 5.5, 1]} />
        <Lightformer form="rect" intensity={3.8} color="#829cff" position={[4, 0.5, -1]} rotation={[0, Math.PI / 3, 0]} scale={[2.2, 5, 1]} />
        <Lightformer form="rect" intensity={2.4} color="#a2d9e6" position={[0, -3, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[5, 2, 1]} />
        <Lightformer form="rect" intensity={1.1} color="#ffffff" position={[0, 4, -3]} scale={[2.5, 1.2, 1]} />
      </Environment>
      <ambientLight intensity={0.16} />
      <directionalLight position={[3, 4, 5]} intensity={1.15} color="#fff5e8" />
      <pointLight position={[-3, 1, -2]} intensity={5.5} color="#536db8" distance={9} />
      <pointLight position={[3, -2, 2]} intensity={3.8} color="#70b9c8" distance={8} />
      <Float speed={0.55} rotationIntensity={0.025} floatIntensity={0.035}><InfinityModel scrollRef={scrollRef} /></Float>
      <Sparkles count={compactViewport ? 18 : 42} scale={6} size={1.1} speed={0.12} opacity={0.22} color="#c6d7e8" />
    </Suspense>
  </Canvas>
}
