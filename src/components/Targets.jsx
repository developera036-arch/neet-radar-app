import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../store/useStore'

function Target({ position, color, pulseSpeed = 1 }) {
  const meshRef = useRef()
  const glowRef = useRef()
  
  useFrame((state) => {
    const t = state.clock.elapsedTime * pulseSpeed
    const scale = 1 + Math.sin(t * 3) * 0.2
    
    if (meshRef.current) {
      meshRef.current.scale.setScalar(scale)
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.3 + Math.sin(t * 2) * 0.2
    }
  })

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[0.15, 0]} />
        <meshBasicMaterial color={color} />
      </mesh>
      
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.2, 0.25, 4]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

export default function Targets() {
  const targets = useStore((state) => state.targets)
  const setTargets = useStore((state) => state.setTargets)

  useEffect(() => {
    const initialTargets = [
      { id: 1, x: 2, z: 3, color: '#ff00ff', type: 'hostile' },
      { id: 2, x: -3, z: 1, color: '#00ff00', type: 'friendly' },
      { id: 3, x: 1, z: -4, color: '#ffff00', type: 'unknown' },
      { id: 4, x: -2, z: -2, color: '#ff0040', type: 'hostile' },
      { id: 5, x: 4, z: -1, color: '#0080ff', type: 'neutral' }
    ]
    setTargets(initialTargets)
  }, [setTargets])

  return (
    <group>
      {targets.map((target) => (
        <Target
          key={target.id}
          position={[target.x, 0.3, target.z]}
          color={target.color}
          pulseSpeed={1 + Math.random() * 0.5}
        />
      ))}
    </group>
  )
}
