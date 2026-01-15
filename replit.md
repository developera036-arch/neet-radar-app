# NEET Radar - Cyberpunk PWA

## Overview
High-performance Cyberpunk-themed Progressive Web App featuring a 3D radar visualization built with React, Three.js, and Vite. Optimized for high-end Android devices like the RedMagic 10 Pro.

## Tech Stack
- **Frontend Framework**: React 18
- **3D Graphics**: Three.js with React Three Fiber
- **Post-processing**: @react-three/postprocessing
- **State Management**: Zustand
- **Styling**: Styled Components
- **Build Tool**: Vite
- **PWA**: vite-plugin-pwa

## Project Structure
```
/
├── index.html              # Entry HTML with PWA meta tags
├── vite.config.js          # Vite config with PWA plugin
├── package.json            # Dependencies
├── public/
│   └── favicon.svg         # Animated radar favicon
└── src/
    ├── index.jsx           # React entry point
    ├── App.jsx             # Main app component with Canvas
    ├── styles/
    │   └── global.css      # Global styles with cyberpunk theme
    ├── store/
    │   └── useStore.js     # Zustand state management
    └── components/
        ├── Scene.jsx       # Main 3D scene with post-processing
        ├── RadarDisc.jsx   # Radar base with concentric rings
        ├── RadarSweep.jsx  # Animated radar sweep line
        ├── GridFloor.jsx   # Cyberpunk grid floor
        ├── Targets.jsx     # Target markers
        ├── ParticleField.jsx # Ambient particles
        ├── Overlay.jsx     # HUD overlay with status
        └── LoadingScreen.jsx # Cyberpunk loading screen
```

## Features
- 3D radar visualization with WebGL
- Post-processing effects (Bloom, Chromatic Aberration, Scanlines)
- Real-time animated sweep and targets
- PWA support with offline capability
- Touch-optimized controls
- Cyberpunk aesthetic with neon colors

## Running the Project
```bash
npm run dev    # Development server on port 5000
npm run build  # Production build
npm run preview # Preview production build
```

## User Preferences
- Target device: RedMagic 10 Pro (high-end Android)
- High-performance graphics preferred
- Cyberpunk aesthetic with cyan/magenta color scheme

## Recent Changes
- January 15, 2026: Initial setup with complete Cyberpunk PWA implementation
