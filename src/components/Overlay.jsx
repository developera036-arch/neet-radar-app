import { useState, useEffect } from 'react'
import styled, { keyframes } from 'styled-components'
import useStore from '../store/useStore'

const glitch = keyframes`
  0%, 100% { transform: translate(0); }
  20% { transform: translate(-2px, 2px); }
  40% { transform: translate(-2px, -2px); }
  60% { transform: translate(2px, 2px); }
  80% { transform: translate(2px, -2px); }
`

const scanline = keyframes`
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
`

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`

const OverlayContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 10;
  overflow: hidden;
`

const CornerFrame = styled.div`
  position: absolute;
  width: 60px;
  height: 60px;
  border: 2px solid var(--cyber-cyan);
  opacity: 0.6;
  
  &.top-left {
    top: 20px;
    left: 20px;
    border-right: none;
    border-bottom: none;
  }
  
  &.top-right {
    top: 20px;
    right: 20px;
    border-left: none;
    border-bottom: none;
  }
  
  &.bottom-left {
    bottom: 20px;
    left: 20px;
    border-right: none;
    border-top: none;
  }
  
  &.bottom-right {
    bottom: 20px;
    right: 20px;
    border-left: none;
    border-top: none;
  }
`

const Header = styled.div`
  position: absolute;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  font-family: 'Orbitron', sans-serif;
`

const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 900;
  color: var(--cyber-cyan);
  text-shadow: 0 0 10px var(--cyber-cyan), 0 0 20px var(--cyber-cyan);
  letter-spacing: 0.3em;
  animation: ${pulse} 2s ease-in-out infinite;
  
  &:hover {
    animation: ${glitch} 0.3s ease-in-out;
  }
`

const Subtitle = styled.p`
  font-size: 0.7rem;
  color: var(--cyber-magenta);
  letter-spacing: 0.5em;
  margin-top: 5px;
  font-family: 'Share Tech Mono', monospace;
`

const StatusBar = styled.div`
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 30px;
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.7rem;
`

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${props => props.$color || 'var(--cyber-cyan)'};
  
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${props => props.$color || 'var(--cyber-cyan)'};
    box-shadow: 0 0 10px ${props => props.$color || 'var(--cyber-cyan)'};
    animation: ${pulse} 1s ease-in-out infinite;
  }
`

const ScanlineEffect = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(0, 255, 245, 0.1),
    transparent
  );
  animation: ${scanline} 4s linear infinite;
`

const DataPanel = styled.div`
  position: absolute;
  top: 100px;
  right: 30px;
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.65rem;
  color: var(--cyber-cyan);
  opacity: 0.7;
  text-align: right;
`

const DataRow = styled.div`
  margin-bottom: 4px;
  
  span {
    color: var(--cyber-magenta);
  }
`

export default function Overlay() {
  const [time, setTime] = useState(new Date())
  const targets = useStore((state) => state.targets)
  const isScanning = useStore((state) => state.isScanning)

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour12: false })
  }

  return (
    <OverlayContainer>
      <ScanlineEffect />
      
      <CornerFrame className="top-left" />
      <CornerFrame className="top-right" />
      <CornerFrame className="bottom-left" />
      <CornerFrame className="bottom-right" />
      
      <Header>
        <Title>NEET RADAR</Title>
        <Subtitle>TACTICAL INTERFACE v2.0</Subtitle>
      </Header>
      
      <DataPanel>
        <DataRow>SYS_TIME: <span>{formatTime(time)}</span></DataRow>
        <DataRow>TARGETS: <span>{targets.length}</span></DataRow>
        <DataRow>STATUS: <span>{isScanning ? 'SCANNING' : 'STANDBY'}</span></DataRow>
        <DataRow>LAT: <span>35.6762</span></DataRow>
        <DataRow>LON: <span>139.6503</span></DataRow>
      </DataPanel>
      
      <StatusBar>
        <StatusItem $color="var(--cyber-cyan)">
          <div className="dot" />
          ONLINE
        </StatusItem>
        <StatusItem $color="var(--cyber-magenta)">
          <div className="dot" />
          {targets.length} TARGETS
        </StatusItem>
        <StatusItem $color="#00ff00">
          <div className="dot" />
          SYNC OK
        </StatusItem>
      </StatusBar>
    </OverlayContainer>
  )
}
