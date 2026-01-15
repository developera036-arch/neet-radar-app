import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Scanline, Noise, Vignette } from '@react-three/postprocessing';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';
import styled from 'styled-components';

const NeonShader = shaderMaterial(
  { uTime: 0, uColor: new THREE.Color('#00ffcc') },
  `varying vec2 vUv; varying vec3 vPos;
   void main() { vUv = uv; vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  `uniform float uTime; uniform vec3 uColor; varying vec3 vPos;
   void main() {
     float glow = 1.0 - abs(sin(vPos.y * 5.0 - uTime * 2.0));
     vec3 col = uColor * glow * 2.0;
     gl_FragColor = vec4(col, 1.0);
   }`
);
extend({ NeonShader });

function City() {
  const ref = useRef();
  const count = 200;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pos = useMemo(() => {
    const arr = [];
    for(let i=0; i<count; i++) arr.push([(Math.random()-0.5)*100, 0, (Math.random()-0.5)*100, Math.random()*20+5]);
    return arr;
  }, []);

  useFrame((state) => (ref.current.material.uniforms.uTime.value = state.clock.elapsedTime));

  React.useLayoutEffect(() => {
    pos.forEach(([x, y, z, h], i) => {
      dummy.position.set(x, h/2, z);
      dummy.scale.set(2, h, 2);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={ref} args={[null, null, count]}>
      <boxGeometry />
      <neonShader key={NeonShader.key} transparent />
    </instancedMesh>
  );
}

const UI = styled.div`
  position: absolute; bottom: 30px; left: 0; width: 100%; text-align: center;
  color: #00ffcc; font-family: monospace; font-weight: bold; pointer-events: none;
  text-shadow: 0 0 10px #00ffcc;
`;

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      <Canvas gl={{ antialias: false }} camera={{ position: [0, 20, 40] }}>
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 10, 100]} />
        <OrbitControls autoRotate autoRotateSpeed={0.5} />
        <City />
        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0} intensity={2.0} radius={0.5} mipmapBlur />
          <Scanline density={2} opacity={0.3} />
          <Noise opacity={0.2} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
      <UI>
        <h1>N.E.E.T. RADAR</h1>
        <p>DEVICE: REDMAGIC 10 PRO</p>
      </UI>
    </div>
  );
}
