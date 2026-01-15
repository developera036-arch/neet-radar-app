import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function RadarDisc() {
  const meshRef = useRef()
  const ringRefs = useRef([])
  
  const rings = useMemo(() => {
    return [1, 2, 3, 4, 5].map((i) => ({
      radius: i * 1.2,
      color: '#00fff5',
      opacity: 0.3 - i * 0.04
    }))
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    ringRefs.current.forEach((ring, i) => {
      if (ring) {
        ring.material.opacity = 0.2 + Math.sin(t * 2 + i) * 0.1
      }
    })
  })

  return (
    <group position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh ref={meshRef}>
        <circleGeometry args={[6, 64]} />
        <meshBasicMaterial
          color="#0a0a0f"
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {rings.map((ring, i) => (
        <mesh
          key={i}
          ref={(el) => (ringRefs.current[i] = el)}
          position={[0, 0, 0.001 * i]}
        >
          <ringGeometry args={[ring.radius - 0.02, ring.radius + 0.02, 64]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={ring.opacity}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      
      {[0, 45, 90, 135].map((angle, i) => (
        <mesh key={`line-${i}`} rotation={[0, 0, (angle * Math.PI) / 180]}>
          <planeGeometry args={[12, 0.02]} />
          <meshBasicMaterial color="#00fff5" transparent opacity={0.2} />
        </mesh>
      ))}
      
      <mesh position={[0, 0, 0.01]}>
        <circleGeometry args={[0.15, 32]} />
        <meshBasicMaterial color="#00fff5" />
      </mesh>
    </group>
  )
}
