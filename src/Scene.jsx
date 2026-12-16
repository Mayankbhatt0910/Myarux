import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const { PI, sin, cos, min, max, floor } = Math
// t = slat position 0..1, s = time. Returns x, y, z, rx, ry, rz, order
const shapes = [
  t => { const a = PI * (1 - t); return [cos(a) * 4.4, sin(a) * 2.4 - 3.1, sin(t * PI) * 0.6, 0, t * 2 - 1, a - PI / 2, 'ZYX'] }, // arch
  (t, s) => [2.6 + sin(t * PI * 2) * 0.5, (t - 0.5) * 8, cos(t * PI * 2) * 0.5, 0, t * PI * 3 + s * 0.3, PI / 2, 'YXZ'], // column
  (t, s) => { const a = t * PI * 4 + s * 0.25; return [cos(a) * 1.3 + 2, (t - 0.5) * 8, sin(a) * 1.3 - 1, 0, -a, PI / 2, 'YXZ'] }, // staircase
  (t, s) => { const a = t * PI * 6 + s * 0.2, r = 3.6 - t * 2; return [cos(a) * r, sin(a) * r, -t * 7, 0, 0.9, a - PI / 2, 'ZYX'] } // tunnel
]
const a = new THREE.Object3D(), b = new THREE.Object3D()
const place = (o, [x, y, z, rx, ry, rz, order]) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz, order) }

function Ribbon({ progress, count }) {
  const group = useRef(), mesh = useRef(), ball = useRef(), p = useRef(0), mouse = useRef([0, 0])
  const still = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  useEffect(() => {
    const move = e => { mouse.current = [e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5] }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])

  useFrame(({ clock, viewport }, delta) => {
    const s = still ? 0 : clock.elapsedTime
    p.current += (progress.current - p.current) * min(1, delta * 4)
    const k = max(0, min(2, floor(p.current))), f = THREE.MathUtils.smoothstep(p.current - k, 0, 1)
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      place(a, shapes[k](t, s)); place(b, shapes[k + 1](t, s))
      a.position.lerp(b.position, f); a.quaternion.slerp(b.quaternion, f)
      a.rotateY(sin(s * 1.4 - t * 10) * 0.35)
      a.scale.setScalar(still ? 1 : max(0, min(1, s * 1.5 - t)))
      a.updateMatrix(); mesh.current.setMatrixAt(i, a.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
    group.current.scale.setScalar(max(0.5, min(1, viewport.width / 10)))
    group.current.rotation.y += (mouse.current[0] * 0.3 - group.current.rotation.y) * 0.05
    group.current.rotation.x += (mouse.current[1] * 0.2 - group.current.rotation.x) * 0.05
    ball.current.scale.setScalar(max(0, p.current - 2) * 0.3)
  })

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
        <boxGeometry args={[0.07, 1.4, 0.75]} />
        <meshStandardMaterial color="#9FB8BD" transparent opacity={0.38} depthWrite={false} roughness={0.35} metalness={0.2} />
      </instancedMesh>
      <mesh ref={ball} position={[0, -1.3, -1]} scale={0}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#0F4650" roughness={0.2} metalness={0.5} />
      </mesh>
    </group>
  )
}

export default function Scene({ progress }) {
  const [visible, setVisible] = useState(true)
  const count = useMemo(() => (typeof window !== 'undefined' && window.innerWidth < 768 ? 64 : 110), [])

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <Canvas
      flat
      dpr={[1, 1.5]}
      frameloop={visible ? 'always' : 'never'}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 8], fov: 45 }}
      aria-hidden="true"
    >
      <ambientLight color="#cfe0e3" intensity={2.4} />
      <directionalLight position={[-4, 5, 6]} intensity={2.3} />
      <directionalLight position={[5, -2, 1]} color="#0F4650" intensity={1.2} />
      <Ribbon progress={progress} count={count} />
    </Canvas>
  )
}