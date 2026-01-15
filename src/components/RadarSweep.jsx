import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../store/useStore'

export default function RadarSweep() {
  const sweepRef = useRef()
  const trailRef = useRef()
  const setRadarAngle = useStore((state) => state.setRadarAngle)
  const isScanning = useStore((state) => state.isScanning)

  const sweepMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color('#00fff5') },
        opacity: { value: 0.8 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float opacity;
        varying vec2 vUv;
        void main() {
          float alpha = opacity * (1.0 - vUv.x) * smoothstep(0.0, 0.1, vUv.y) * smoothstep(1.0, 0.9, vUv.y);
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  }, [])

  const trailMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color('#00fff5') },
        time: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float time;
        varying vec2 vUv;
        void main() {
          float alpha = 0.3 * vUv.x * (1.0 - vUv.y);
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  }, [])

  useFrame((state) => {
    if (!isScanning) return
    
    const angle = state.clock.elapsedTime * 0.8
    if (sweepRef.current) {
      sweepRef.current.rotation.y = angle
    }
    if (trailRef.current) {
      trailRef.current.rotation.y = angle
      trailRef.current.material.uniforms.time.value = state.clock.elapsedTime
    }
    setRadarAngle(angle)
  })

  return (
    <group position={[0, 0.05, 0]}>
      <mesh ref={sweepRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 0.1]} />
        <primitive object={sweepMaterial} attach="material" />
      </mesh>
      
      <mesh ref={trailRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0, 6, 1, 32, 0, Math.PI / 3]} />
        <primitive object={trailMaterial} attach="material" />
      </mesh>
    </group>
  )
}
