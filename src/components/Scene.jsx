import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, Scanline, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import RadarDisc from './RadarDisc'
import RadarSweep from './RadarSweep'
import GridFloor from './GridFloor'
import Targets from './Targets'
import ParticleField from './ParticleField'
import useStore from '../store/useStore'

export default function Scene() {
  const groupRef = useRef()
  const glitchIntensity = useStore((state) => state.glitchIntensity)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05
    }
  })

  return (
    <>
      <color attach="background" args={['#0a0a0f']} />
      <fog attach="fog" args={['#0a0a0f', 15, 40]} />
      
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 10, 0]} intensity={1} color="#00fff5" />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#ff00ff" />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#0080ff" />
      
      <group ref={groupRef}>
        <RadarDisc />
        <RadarSweep />
        <GridFloor />
        <Targets />
        <ParticleField />
      </group>
      
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={8}
        maxDistance={25}
        minPolarAngle={Math.PI * 0.1}
        maxPolarAngle={Math.PI * 0.45}
        enableDamping
        dampingFactor={0.05}
      />
      
      <EffectComposer>
        <Bloom
          intensity={1.5}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.002 + glitchIntensity * 0.01, 0.002 + glitchIntensity * 0.01)}
        />
        <Scanline
          blendFunction={BlendFunction.OVERLAY}
          density={1.5}
          opacity={0.1}
        />
        <Noise
          blendFunction={BlendFunction.OVERLAY}
          opacity={0.05}
        />
      </EffectComposer>
    </>
  )
}
