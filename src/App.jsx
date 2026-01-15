import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import styled from 'styled-components'
import Scene from './components/Scene'
import Overlay from './components/Overlay'
import LoadingScreen from './components/LoadingScreen'

const AppContainer = styled.div`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  background: #0a0a0f;
  position: relative;
  overflow: hidden;
`

const CanvasContainer = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
`

export default function App() {
  return (
    <AppContainer>
      <CanvasContainer>
        <Canvas
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true
          }}
          camera={{ position: [0, 8, 12], fov: 50 }}
          flat
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </CanvasContainer>
      <Overlay />
      <LoadingScreen />
    </AppContainer>
  )
}
