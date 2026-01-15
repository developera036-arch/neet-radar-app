import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';

// --- 敵の信号 (赤い光点) ---
function Enemies() {
  const count = 50; // 敵の数
  const mesh = useRef();
  
  // 敵の位置をランダム生成
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 200;
      const xFactor = -50 + Math.random() * 100;
      const yFactor = -50 + Math.random() * 100;
      const zFactor = -50 + Math.random() * 100;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (!mesh.current) return;
    
    // 敵を浮遊させる
    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
      t = particle.t += speed / 2;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t);
      
      dummy.position.set(
        (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshBasicMaterial color="#ff0000" /> {/* 赤い敵 */}
    </instancedMesh>
  );
}

// --- 街 (パルス明滅) ---
function CyberCity() {
  const meshRef = useRef();
  const count = 400;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 100;
      const h = Math.random() * 20 + 2;
      if(Math.abs(x) > 5 || Math.abs(z) > 5) // 中心を空ける
        temp.push({ x, z, h });
    }
    return temp;
  }, []);

  React.useLayoutEffect(() => {
    if (!meshRef.current) return;
    particles.forEach((p, i) => {
      dummy.position.set(p.x, p.h / 2, p.z);
      dummy.scale.set(1, p.h, 1);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [particles, dummy]);

  useFrame((state) => {
    if (meshRef.current) {
      // 呼吸するように明滅させる
      const intensity = 1.5 + Math.sin(state.clock.elapsedTime * 2) * 0.5;
      meshRef.current.material.emissiveIntensity = intensity;
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#000000"
        emissive="#00ff41" // 濃いサイバーグリーン
        emissiveIntensity={1.5}
        wireframe={true}
        transparent={true}
        opacity={0.8}
      />
    </instancedMesh>
  );
}

// --- メインアプリ ---
export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000000' }}>
      <Canvas camera={{ position: [0, 30, 60], fov: 50 }}>
        <color attach="background" args={['#000500']} /> {/* ほんのり緑がかった黒 */}
        <fog attach="fog" args={['#000500', 10, 90]} />
        
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        
        <CyberCity />
        <Enemies /> {/* 敵を表示 */}
        
        <OrbitControls autoRotate autoRotateSpeed={0.8} />
        
        {/* レーダーUI */}
        <Html position={[0, 0, 0]} center>
          <div style={{ 
            color: '#00ff41', 
            fontFamily: 'monospace', 
            fontSize: '1.5rem', 
            textShadow: '0 0 10px #00ff41',
            letterSpacing: '5px',
            textAlign: 'center',
            background: 'rgba(0,0,0,0.5)',
            padding: '10px'
          }}>
            SCANNING...
          </div>
        </Html>
      </Canvas>

      {/* 画面下部UI */}
      <div style={{
        position: 'absolute', bottom: 40, width: '100%', 
        textAlign: 'center', pointerEvents: 'none'
      }}>
        <h1 style={{
          color: '#ff003c', // 敵対色（赤）
          fontFamily: 'monospace', fontSize: '24px', margin: 0,
          textShadow: '0 0 15px red'
        }}>
          THREAT DETECTED
        </h1>
        <p style={{ color: '#00ff41', fontSize: '12px' }}>
          REDMAGIC TACTICAL OS v1.0
        </p>
      </div>
    </div>
  );
}
