import { useState, useEffect } from 'react'
import styled, { keyframes } from 'styled-components'

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; visibility: hidden; }
`

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.95); }
`

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`

const glitch = keyframes`
  0%, 100% { clip-path: inset(0 0 0 0); }
  20% { clip-path: inset(20% 0 60% 0); }
  40% { clip-path: inset(80% 0 0 0); }
  60% { clip-path: inset(40% 0 40% 0); }
  80% { clip-path: inset(0 0 80% 0); }
`

const LoadingContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #0a0a0f;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${props => props.$loaded ? fadeOut : 'none'} 0.5s ease-out forwards;
  animation-delay: ${props => props.$loaded ? '0.5s' : '0s'};
`

const Logo = styled.div`
  font-family: 'Orbitron', sans-serif;
  font-size: 2rem;
  font-weight: 900;
  color: var(--cyber-cyan);
  text-shadow: 0 0 20px var(--cyber-cyan), 0 0 40px var(--cyber-cyan);
  animation: ${pulse} 1.5s ease-in-out infinite;
  margin-bottom: 40px;
  letter-spacing: 0.3em;
  
  &::after {
    content: 'NEET RADAR';
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    color: var(--cyber-magenta);
    animation: ${glitch} 2s infinite;
    opacity: 0.5;
  }
`

const SpinnerContainer = styled.div`
  position: relative;
  width: 80px;
  height: 80px;
  margin-bottom: 30px;
`

const SpinnerRing = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 2px solid transparent;
  border-top-color: var(--cyber-cyan);
  border-radius: 50%;
  animation: ${rotate} ${props => props.$duration || '1s'} linear infinite;
  
  &:nth-child(2) {
    width: 60px;
    height: 60px;
    top: 10px;
    left: 10px;
    border-top-color: var(--cyber-magenta);
    animation-direction: reverse;
  }
  
  &:nth-child(3) {
    width: 40px;
    height: 40px;
    top: 20px;
    left: 20px;
    border-top-color: var(--cyber-blue);
  }
`

const ProgressBar = styled.div`
  width: 200px;
  height: 4px;
  background: rgba(0, 255, 245, 0.2);
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 15px;
`

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, var(--cyber-cyan), var(--cyber-magenta));
  width: ${props => props.$progress}%;
  transition: width 0.3s ease-out;
  box-shadow: 0 0 10px var(--cyber-cyan);
`

const StatusText = styled.p`
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.7rem;
  color: var(--cyber-cyan);
  letter-spacing: 0.2em;
`

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [status, setStatus] = useState('INITIALIZING SYSTEMS...')

  useEffect(() => {
    const statuses = [
      'INITIALIZING SYSTEMS...',
      'LOADING 3D ENGINE...',
      'CALIBRATING RADAR...',
      'ESTABLISHING CONNECTION...',
      'SYSTEM READY'
    ]

    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 20
        if (newProgress >= 100) {
          clearInterval(interval)
          setStatus('SYSTEM READY')
          setTimeout(() => setLoaded(true), 500)
          return 100
        }
        
        const statusIndex = Math.min(
          Math.floor(newProgress / 25),
          statuses.length - 1
        )
        setStatus(statuses[statusIndex])
        
        return newProgress
      })
    }, 300)

    return () => clearInterval(interval)
  }, [])

  if (loaded) {
    return (
      <LoadingContainer $loaded={true}>
        <Logo>NEET RADAR</Logo>
      </LoadingContainer>
    )
  }

  return (
    <LoadingContainer $loaded={false}>
      <Logo>NEET RADAR</Logo>
      
      <SpinnerContainer>
        <SpinnerRing $duration="1s" />
        <SpinnerRing $duration="1.5s" />
        <SpinnerRing $duration="2s" />
      </SpinnerContainer>
      
      <ProgressBar>
        <ProgressFill $progress={progress} />
      </ProgressBar>
      
      <StatusText>{status}</StatusText>
    </LoadingContainer>
  )
}
