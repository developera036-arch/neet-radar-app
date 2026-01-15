import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function GridFloor() {
  const gridRef = useRef()
  
  const gridMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        gridColor: { value: new THREE.Color('#00fff5') },
        fadeDistance: { value: 20.0 }
      },
      vertexShader: `
        varying vec3 vPosition;
        varying vec2 vUv;
        void main() {
          vPosition = position;
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 gridColor;
        uniform float fadeDistance;
        varying vec3 vPosition;
        varying vec2 vUv;
        
        void main() {
          vec2 coord = vPosition.xz;
          vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
          float line = min(grid.x, grid.y);
          float gridLine = 1.0 - min(line, 1.0);
          
          float dist = length(vPosition.xz);
          float fade = 1.0 - smoothstep(0.0, fadeDistance, dist);
          
          float pulse = sin(dist * 0.5 - time * 2.0) * 0.5 + 0.5;
          
          float alpha = gridLine * fade * 0.3 * (0.5 + pulse * 0.5);
          
          gl_FragColor = vec4(gridColor, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  }, [])

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.material.uniforms.time.value = state.clock.elapsedTime
    }
  })

  return (
    <mesh ref={gridRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <planeGeometry args={[40, 40, 40, 40]} />
      <primitive object={gridMaterial} attach="material" />
    </mesh>
  )
}
