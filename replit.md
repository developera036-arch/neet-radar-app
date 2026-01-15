# N.E.E.T. RADAR - Cyberpunk PWA

## Overview
High-performance Cyberpunk PWA featuring a 3D procedural city visualization with neon-lit buildings, custom shaders, and post-processing effects. Optimized for RedMagic 10 Pro.

## Tech Stack
- **Frontend**: React 19
- **3D Graphics**: Three.js with React Three Fiber
- **Post-processing**: @react-three/postprocessing (Bloom, Scanline, Noise, Vignette)
- **Styling**: Styled Components
- **Build Tool**: Vite 6
- **PWA**: vite-plugin-pwa

## Project Structure
```
/
├── index.html          # Entry HTML
├── vite.config.js      # Vite config with PWA
├── package.json        # Dependencies
├── public/
│   └── favicon.svg     # Radar favicon
└── src/
    ├── main.jsx        # React entry point
    ├── index.css       # Base styles
    └── App.jsx         # Main app with 3D city scene
```

## Features
- 200 instanced neon buildings with custom shader
- Animated glow effect pulsing up buildings
- Auto-rotating camera flyover
- Post-processing effects (Bloom, Scanlines, Noise, Vignette)
- PWA with offline support
- Portrait orientation optimized

## Commands
```bash
npm run dev      # Dev server on port 5000
npm run build    # Production build
npm run preview  # Preview build
```

## Target Device
RedMagic 10 Pro (High-end Android)
