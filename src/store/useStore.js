import { create } from 'zustand'

const useStore = create((set) => ({
  radarAngle: 0,
  scanProgress: 0,
  targets: [],
  isScanning: true,
  glitchIntensity: 0,
  
  setRadarAngle: (angle) => set({ radarAngle: angle }),
  setScanProgress: (progress) => set({ scanProgress: progress }),
  setTargets: (targets) => set({ targets }),
  toggleScanning: () => set((state) => ({ isScanning: !state.isScanning })),
  setGlitchIntensity: (intensity) => set({ glitchIntensity: intensity }),
  
  addTarget: (target) => set((state) => ({
    targets: [...state.targets, { ...target, id: Date.now() }]
  })),
  
  removeTarget: (id) => set((state) => ({
    targets: state.targets.filter((t) => t.id !== id)
  }))
}))

export default useStore
